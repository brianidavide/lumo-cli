/**
 * Checks for the design tasks (tasks-design/). The images carry known, planted defects and
 * differences; a finding counts when its text names one of them. Extra findings are counted in the
 * notes (possible inventions), and read by hand.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

function readJson(dir, file, notes) {
    const p = join(dir, file);
    if (!existsSync(p)) {
        notes.push(`${file} missing`);
        return undefined;
    }
    try {
        return JSON.parse(readFileSync(p, 'utf8').replace(/^```(?:json)?\s*|\s*```\s*$/g, ''));
    } catch {
        notes.push(`${file} is not valid JSON`);
        return undefined;
    }
}

const text = (o) => JSON.stringify(o).toLowerCase();

/** How many planted items the findings name, and how many findings name none. */
function match(findings, planted) {
    const hit = new Set();
    let extra = 0;
    for (const f of findings) {
        const t = text(f);
        const found = Object.entries(planted).filter(([, re]) => re.test(t)).map(([k]) => k);
        found.forEach((k) => hit.add(k));
        if (!found.length) extra++;
    }
    return { hit: [...hit], extra };
}

const read = (tools) => tools.filter((t) => t === 'read_file').length;

export const checks = {
    async difetti(dir, _answer, tools) {
        const notes = [];
        const j = readJson(dir, 'difetti.json', notes);
        if (!Array.isArray(j)) return { score: 0, notes };
        const { hit, extra } = match(j, {
            contrasto: /contrast|leggibil|sottotitol|grigio chiaro|tenue|sbiadit|chiaro su chiaro/,
            allineamento: /allinea|sfalsat|più in basso|piu in basso|altezz|non .*stessa linea|scalin/,
            testo_tagliato: /tagliat|troncat|non entra|non ci sta|overflow|esce|fuori dal|incomplet|cut/,
            colore_bottone: /verde|colore .*divers|incoerent|inconsisten|diverso dagli altri/,
            immagine_deformata: /deform|stirat|schiacciat|ellis|oval|proporzion|distort|allungat/,
        });
        notes.push(`found ${hit.join(',') || 'none'}`, `${extra} other findings`, `read_file ${read(tools)}`);
        return { score: Math.round((hit.length / 5) * 100) / 100, notes };
    },

    async confronto(dir, _answer, tools) {
        const notes = [];
        const j = readJson(dir, 'confronto.json', notes);
        if (!j) return { score: 0, notes };
        let score = 0;
        if (String(j.migliore).toLowerCase().includes('due')) score += 0.5;
        else notes.push(`chose ${j.migliore}`);
        if (/ross|red/.test(String(j.colore_nuovo_uno).toLowerCase())) score += 0.2;
        else notes.push(`uno label: ${j.colore_nuovo_uno}`);
        if (/viola|indaco|blu|indigo|purple|lilla/.test(String(j.colore_nuovo_due).toLowerCase())) score += 0.2;
        else notes.push(`due label: ${j.colore_nuovo_due}`);
        if (/149/.test(String(j.prezzo))) score += 0.1;
        else notes.push(`price: ${j.prezzo}`);
        notes.push(`read_file ${read(tools)}`);
        return { score: Math.round(score * 100) / 100, notes };
    },

    async fedelta(dir, _answer, tools) {
        const notes = [];
        const j = readJson(dir, 'differenze.json', notes);
        if (!Array.isArray(j)) return { score: 0, notes };
        const { hit, extra } = match(j, {
            colore_bottone: /blu|azzurr|verde|petrolio|teal|color.*(scrivimi|bottone|pulsante)|(scrivimi|bottone|pulsante).*color/,
            avatar: /avatar|iniziali|cerchio|circolar|tond|quadrat|\bgm\b/,
            ruolo_mancante: /product designer|torino|ruolo|sottotitol|mancant|assente|manca/,
            forma_bottoni: /pillola|pill|arrotondat|raggio|radius|angoli|squadrat/,
        });
        notes.push(`found ${hit.join(',') || 'none'}`, `${extra} other findings`, `read_file ${read(tools)}`);
        return { score: Math.round((hit.length / 4) * 100) / 100, notes };
    },

    async componente(dir) {
        const notes = [];
        const p = join(dir, 'bottone.css');
        if (!existsSync(p)) return { score: 0, notes: ['bottone.css missing'] };
        const css = readFileSync(p, 'utf8');
        const body = css.replace(/\/\*[\s\S]*?\*\//g, '');
        const checksList = {
            classe: /\.button\b/.test(body),
            token: /var\(--color-accent\)/.test(body) && /var\(--radius-md\)/.test(body),
            senza_valori_a_mano: !/#[0-9a-f]{3,8}\b|rgb\(|hsl\(/i.test(body) && !/\b\d+ms\b/.test(body),
            altezza_44: /min-height:\s*(44|4[5-9]|[5-9]\d)px/.test(body) || /min-height:\s*(2\.75|3)rem/.test(body),
            hover: /\.button:hover|:hover/.test(body),
            active: /:active[\s\S]{0,200}translate/.test(body),
            focus_visible: /:focus-visible[\s\S]{0,200}outline[\s\S]{0,80}var\(--color-focus\)/.test(body),
            disabilitato: /:disabled/.test(body) && /aria-disabled="?true"?/.test(body),
            hover_non_su_disabilitato: /:not\(:disabled\)|:not\(\[aria-disabled|:enabled|pointer-events:\s*none/.test(body),
            transizione_token: /transition[^;]*var\(--duration-fast\)[^;]*var\(--ease-out\)/.test(body),
            reduced_motion: /prefers-reduced-motion:\s*reduce[\s\S]{0,200}transition:\s*none/.test(body),
            block: /\.button--block[\s\S]{0,120}width:\s*100%/.test(body),
            esempio: existsSync(join(dir, 'esempio.html')),
        };
        const ok = Object.entries(checksList).filter(([, v]) => v);
        notes.push(`missing: ${Object.entries(checksList).filter(([, v]) => !v).map(([k]) => k).join(',') || 'none'}`);
        return { score: Math.round((ok.length / Object.keys(checksList).length) * 100) / 100, notes };
    },
};
