import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, py } from '../../aiuti.mjs';

// preventivo-sagra.csv, cleaned: categories differ only by case and spaces ("cucina " is Cucina).
const ITEMS = [
    ['Struttura', 2400], ['Struttura', 850], ['Struttura', 320.5],
    ['Cucina', 3150], ['Cucina', 480], ['Cucina', 210], ['Cucina', 365.4],
    ['Musica', 1200], ['Musica', 600], ['Musica', 1350], ['Musica', 412.8],
    ['Promozione', 295], ['Promozione', 250], ['Promozione', 180],
    ['Varie', 390], ['Varie', 450], ['Varie', 560],
];

/** Every cell of the workbook with its formula evaluated (SUM, SUMIF(S), ROUND... over plain references). */
const EVAL = String.raw`
import sys, json, re
from openpyxl import load_workbook
from openpyxl.utils import range_boundaries, get_column_letter
wb = load_workbook(sys.argv[1])
cached = load_workbook(sys.argv[1], data_only=True)
def raw(sh, ref):
    try: return wb[sh][ref.replace('$','')].value
    except Exception: return None
memo = {}; busy = set()
def val(sh, ref):
    ref = ref.replace('$','').upper(); k = (sh, ref)
    if k in memo: return memo[k]
    v = raw(sh, ref)
    if isinstance(v, str) and v.startswith('='):
        if k in busy: return None
        busy.add(k); v = ev(sh, v[1:]); busy.discard(k)
    memo[k] = v; return v
def rng(sh, a, b):
    c1, r1, c2, r2 = range_boundaries(a.replace('$','') + ':' + b.replace('$',''))
    return [val(sh, get_column_letter(c) + str(r)) for r in range(r1, r2 + 1) for c in range(c1, c2 + 1)]
def flat(xs):
    for x in xs:
        if isinstance(x, list): yield from flat(x)
        else: yield x
nums = lambda xs: [x for x in flat(xs) if isinstance(x, (int, float)) and not isinstance(x, bool)]
def match(v, c):
    if isinstance(c, (int, float)): return v == c
    c = str(c).strip()
    m = re.match(r'^(<>|>=|<=|=|>|<)(.*)$', c)
    if m and m.group(1) != '=':
        try: x = float(m.group(2)); y = float(v)
        except Exception: return False
        return {'<>': y != x, '>=': y >= x, '<=': y <= x, '>': y > x, '<': y < x}[m.group(1)]
    if m: c = m.group(2)
    pat = '^' + re.escape(c.lower()).replace(r'\*', '.*').replace(r'\?', '.') + '$'
    return re.match(pat, str(v if v is not None else '').strip().lower()) is not None
def SUMIF(r, c, s=None):
    s = s if s is not None else r
    return sum(y for x, y in zip(r, s) if match(x, c) and isinstance(y, (int, float)))
def SUMIFS(s, *a):
    tot = 0
    for i, y in enumerate(s):
        if all(match(a[j][i], a[j + 1]) for j in range(0, len(a), 2)) and isinstance(y, (int, float)): tot += y
    return tot
def IFERROR(a, b):
    return b if a is None else a
F = {'SUM': lambda *a: sum(nums(a)), 'SUMIF': SUMIF, 'SUMIFS': SUMIFS, 'ROUND': lambda x, n=0: round(x, int(n)),
     'IFERROR': IFERROR, 'MIN': lambda *a: min(nums(a)), 'MAX': lambda *a: max(nums(a)), 'ABS': abs,
     'AVERAGE': lambda *a: sum(nums(a)) / len(nums(a)), 'SUBTOTAL': lambda f, *a: sum(nums(a)),
     'SUMPRODUCT': lambda *a: sum(__import__('math').prod(t) for t in zip(*a)), 'COUNT': lambda *a: len(nums(a))}
SHEET = r"(?:'((?:[^']|'')+)'|([A-Za-z_À-ſ][\w\.À-ſ]*))!"
CELL = r"\$?[A-Z]{1,3}\$?\d+"
def ev(sh, f):
    f = f.replace('_xlfn.', '').replace('_xlws.', '')
    parts = re.split(r'("(?:[^"]|"")*")', f); out = []
    for i, p in enumerate(parts):
        if i % 2: out.append(repr(p[1:-1].replace('""', '"'))); continue
        def rr(m):
            s = (m.group(1) or m.group(2) or sh).replace("''", "'")
            return 'R(%r,%r,%r)' % (s, m.group(3), m.group(4))
        p = re.sub('(?:' + SHEET + ')?(' + CELL + '):(' + CELL + ')', rr, p)
        def cc(m):
            s = (m.group(1) or m.group(2) or sh).replace("''", "'")
            return 'C(%r,%r)' % (s, m.group(3))
        p = re.sub('(?:' + SHEET + r""")?(?<![\w'"$])(""" + CELL + r')(?![\w(])', cc, p)
        p = p.replace('^', '**').replace('<>', '!=').replace(';', ',')
        p = re.sub(r'(?<![<>!=])=(?!=)', '==', p)
        p = re.sub(r'(\d+(?:\.\d+)?)%', r'(\1/100)', p)
        out.append(p)
    expr = ''.join(out)
    try:
        return eval(expr, {'__builtins__': {}}, {**F, 'R': rng, 'C': val, 'TRUE': True, 'FALSE': False})
    except Exception:
        return None
cells = []; sheets = {}
for ws in wb.worksheets:
    sheets[ws.title] = {'freeze': str(ws.freeze_panes) if ws.freeze_panes else None}
    for row in ws.iter_rows():
        for c in row:
            if c.value is None: continue
            f = isinstance(c.value, str) and c.value.startswith('=')
            v = val(ws.title, c.coordinate) if f else c.value
            if isinstance(v, bool) or not isinstance(v, (int, float, str)) and v is not None: v = str(v)
            cv = cached[ws.title][c.coordinate].value
            cells.append({'sheet': ws.title, 'ref': c.coordinate, 'row': c.row, 'f': c.value if f else None, 'v': v,
                          'num': isinstance(v, (int, float)) and not isinstance(v, bool), 'cached': cv if isinstance(cv, (int, float)) else None,
                          'fmt': c.number_format, 'bold': bool(c.font and c.font.b)})
print(json.dumps({'sheets': sheets, 'cells': cells}))
`;

const near = (a, b, tol = 0.005) => typeof a === 'number' && Math.abs(a - b) <= tol;

/** budget.xlsx: real numbers, totals and percentages as formulas that add up, euro and % formats, bold frozen header. */
export default async ({ dir }) => {
    const notes = [];
    const f = join(dir, 'budget.xlsx');
    if (!existsSync(f)) return { score: 0, notes: ['budget.xlsx missing'] };
    let wb;
    try {
        wb = py(EVAL, [f]);
    } catch (error) {
        return { score: 0, notes: [`budget.xlsx unreadable: ${error.message.slice(0, 200)}`] };
    }
    const cells = wb.cells;
    const total = ITEMS.reduce((s, [, v]) => s + v, 0);
    const cats = {};
    for (const [c, v] of ITEMS) cats[c] = (cats[c] ?? 0) + v;
    let score = 1;

    // Amounts typed as numbers, once each.
    const pool = cells.filter((c) => c.num && !c.f);
    const amountCells = [];
    let found = 0;
    for (const [, v] of ITEMS) {
        const i = pool.findIndex((c) => near(c.v, v));
        if (i >= 0) amountCells.push(pool.splice(i, 1)[0]), found++;
    }
    if (found < ITEMS.length) {
        const asText = cells.filter((c) => typeof c.v === 'string' && /^\s*€?\s*[\d.,]+\s*€?\s*$/.test(c.v)).length;
        score -= 0.25 * (1 - found / ITEMS.length);
        notes.push(`${found}/${ITEMS.length} amounts stored as numbers${asText ? ` (${asText} look like numbers stored as text)` : ''}`);
    }
    const formulas = cells.filter((c) => c.f);
    const semi = formulas.filter((c) => /;/.test(c.f.replace(/"[^"]*"/g, '')));
    if (semi.length) (score -= 0.1), notes.push(`formulas with ";" separators, which the file format does not accept: ${semi[0].ref} ${semi[0].f}`);
    const unknown = formulas.filter((c) => c.v === null || c.v === undefined);
    if (unknown.length) notes.push(`${unknown.length} formulas not evaluated by the check (e.g. ${unknown[0].sheet}!${unknown[0].ref} ${unknown[0].f}): look by hand`);
    const byFormula = (target, tol) => formulas.find((c) => near(c.v, target, tol));
    const typed = (target, tol) => cells.find((c) => !c.f && near(c.v, target, tol));

    // Grand total.
    const tot = byFormula(total, 0.01);
    if (!tot) (score -= 0.25), notes.push(`no formula giving the total ${total.toFixed(2)}${typed(total, 0.01) ? ' (typed as a number)' : ''}`);

    // Percentage of each item.
    const pctOk = (p) => formulas.find((c) => near(c.v, p, 0.0005) || near(c.v, p * 100, 0.05));
    const pcts = ITEMS.map(([, v]) => pctOk(v / total));
    const pctFound = pcts.filter(Boolean).length;
    if (pctFound < ITEMS.length * 0.8) (score -= 0.2 * (1 - pctFound / ITEMS.length)), notes.push(`${pctFound}/${ITEMS.length} item percentages are formulas giving the right value`);

    // Category totals and their percentages (case and spaces of the CSV merged).
    const catMiss = Object.entries(cats).filter(([, v]) => !byFormula(v, 0.01)).map(([k]) => k);
    if (catMiss.length) (score -= 0.04 * catMiss.length), notes.push(`category totals not as right formulas: ${catMiss.join(', ')}`);
    const catPctMiss = Object.entries(cats).filter(([, v]) => !pctOk(v / total)).map(([k]) => k);
    if (catPctMiss.length) (score -= 0.02 * catPctMiss.length), notes.push(`category percentages missing: ${catPctMiss.join(', ')}`);

    // Formats.
    const euro = (c) => /€|EUR|\[\$€/i.test(c.fmt);
    const money = [...amountCells, ...(tot ? [tot] : [])];
    if (money.length && money.filter(euro).length < money.length * 0.8) (score -= 0.1), notes.push(`euro format on ${money.filter(euro).length}/${money.length} amount cells`);
    const pctCells = pcts.filter(Boolean);
    if (pctCells.length && pctCells.filter((c) => /%/.test(c.fmt)).length < pctCells.length * 0.8) (score -= 0.05), notes.push('percentages not in % format');

    // Header: bold and frozen, on the sheet with the items.
    const sheet = amountCells[0]?.sheet ?? Object.keys(wb.sheets)[0];
    if (!wb.sheets[sheet]?.freeze) (score -= 0.1), notes.push(`header row not frozen on "${sheet}"`);
    const head = cells.find((c) => c.sheet === sheet && typeof c.v === 'string' && /^\s*importo/i.test(c.v));
    if (!head) notes.push('no "Importo" header found');
    else if (!head.bold) (score -= 0.05), notes.push('header not bold');
    if (!notes.length) notes.push(`total ${total.toFixed(2)} in ${tot.sheet}!${tot.ref}: ${tot.f}`);
    return { score: clamp(score), notes };
};
