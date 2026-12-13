// Genera catalogo-dati.js dalla fonte unica (tokens.css) e dall'esito di controlla-valori.mjs: la tabella dei token
// del catalogo non si scrive a mano. Uso: node lavoro/genera-dati-catalogo.mjs (dalla cartella della direzione).
import { readFileSync, writeFileSync } from 'node:fs';
const css = readFileSync('tokens.css', 'utf8');
const esiti = JSON.parse(readFileSync('lavoro/valori.json', 'utf8')).esiti;
const per = Object.fromEntries(esiti.map((e) => [e.nome, e]));
const token = [];
let gruppo = '';
for (const riga of css.split('\n')) {
  const g = riga.match(/\/\* ---- (.+?) ---- \*\//); if (g) { gruppo = g[1]; continue; }
  const m = riga.match(/^\s*(--[\w-]+):\s*([^;]+);\s*(?:\/\*\s*(.*?)\s*\*\/)?/);
  if (!m) continue;
  const e = per[m[1]];
  token.push({ gruppo, nome: m[1], valore: m[2].trim(), nota: m[3] || '', controllo: e ? (e.nota ? 'dichiarato' : 'tracciato') : '', fonteControllo: e?.fonte || '', stile: e?.stile || '' });
}
writeFileSync('catalogo-dati.js', `// Generato da lavoro/genera-dati-catalogo.mjs il ${new Date().toISOString()}: non modificare a mano.\nwindow.TOKEN = ${JSON.stringify(token, null, 1)};\n`);
console.log(token.length, 'token');
