// Riassume una corsa di coda.mjs in prove/completamento/riepilogo.json (letto dal catalogo): una riga per lavoro, con l'ultima riga
// utile del suo log e il suo codice di uscita. I numeri non si scrivono a mano: stanno nei log.
// Uso: [PROVE=prove/lingue-seo] node lavoro/riepilogo-prove.mjs <cartella della corsa>   (scrive $PROVE/riepilogo.json; predefinito prove/completamento)
import {readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join, relative} from 'node:path';
const dir = process.argv[2];
const NOMI = {controlli: 'Controlli del completamento (tastiera, senza script, ridotto, copia, scheda in secondo piano…)', 'esame-normale': 'Esame dell\'impaginazione, testo 100%, larghezze delle soglie e dei dispositivi',
  'esame-carattere': 'Esame dell\'impaginazione, testo del browser al 125, 150, 200%', 'esame-zoom': 'Esame dell\'impaginazione, zoom al 125, 150, 200%', 'esame-sistema': 'Esame dell\'impaginazione, testo del sistema (Chrome 146+)',
  dispositivi: 'Quindici dispositivi × pagina e quattordici stati', contrasto: 'Contrasto del testo reso (minimi 4,5 e 3)', sopra: 'Menu e lingue sopra la pagina, la pagina torna com\'era', 'pulsanti-finti': 'Pulsanti finti', transizioni: 'Transizioni cancellate'};
const MOTORI = {c: 'chromium', f: 'firefox', w: 'webkit'};
const righe = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.esito.json')).sort()) {
  const id = f.replace('.esito.json', ''), es = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  const log = readFileSync(join(dir, id + '.log'), 'utf8').split('\n').map((x) => x.trim()).filter(Boolean);
  const ultime = log.slice(-3).filter((x) => !/^\s*(LIMITE|\w+ ·)/.test(x));
  const chiave = id.slice(2);
  const esito = (log.filter((x) => /controlli passati|cose da guardare|testi sotto il minimo|Tutto pulito|casi puliti|ok, \d+ NO|NO\b.*ok|passati|controlli passano|Nessun conflitto|Ogni lettera/.test(x)).pop() || ultime.pop() || '').replace(/\s*\(foto in [^)]*\)/, '');
  righe.push({prova: NOMI[chiave] || chiave, motore: MOTORI[id[0]], esito: esito.slice(0, 220) + (es.codice === 0 ? '' : ` · codice ${es.codice}`), ok: es.codice === 0 ? true : /cose da guardare|difetti|NO/.test(esito) ? false : null, dove: `${relative(process.cwd(), join(dir, id + '.log'))}`});
}
writeFileSync(`${process.env.PROVE || 'prove/completamento'}/riepilogo.json`, JSON.stringify(righe, null, 1));
console.log(righe.length, 'righe');
for (const r of righe) console.log(`${r.ok === true ? 'ok ' : r.ok === false ? 'NO ' : '?? '} ${r.motore} ${r.prova}: ${r.esito}`);
