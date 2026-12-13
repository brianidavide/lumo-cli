// Genera ciò che nel catalogo non si scrive a mano (incarico 11):
//   1. i tratti della pagina, estratti dal codice vero di index.html, tra <!-- tratti:inizio --> e <!-- tratti:fine -->;
//   2. catalogo-prove.js: i quindici dispositivi di dispositivi.mjs della skill e gli esiti dai log delle corse
//      (prove/completamento/dispositivi/<motore>.json e prove/completamento/riepilogo.json).
// Uso (dalla cartella del percorso): node lavoro/genera-catalogo.mjs
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {DISPOSITIVI} = await import(pathToFileURL(`${SKILL}/dispositivi.mjs`).href);

// ---------- 1. i tratti ----------
const html = readFileSync('index.html', 'utf8');
const sezioni = [...html.matchAll(/<section class="tratto[^>]*data-tratto>[\s\S]*?<\/section>/g)].map((m) => m[0]);
const piede = html.match(/<footer class="piede">[\s\S]*?<\/footer>/)[0];
const SCHEDE = [
  ['1. Installazione', '.tratto--terminale · .schede', 'Cambio di scheda: il pannello entra in 400 ms dal basso con la curva di entrata (Tailscale: schede in 150 ms). Frecce, Home e Fine fra le schede; Tab porta al pannello.', 'tre schede (riposo, scelta, fuoco); senza JavaScript le tre vie stanno una sotto l\'altra e le schede spariscono; ridotto: cambio istantaneo.'],
  ['2. Prima sessione', '.avvio · .passo · .finestra--appesa', 'Al computer il terminale resta fermo (sticky) e stampa il passo che si sta leggendo, una riga ogni 110 ms, con una pausa su «Waiting…»; al telefono stampa tutto quando entra in vista. Il fuoco su un passo lo stampa.', 'senza JavaScript e ridotto: il terminale è tutto scritto.'],
  ['3. Permessi', '.tratto--terminale · .permessi · .modi · .chiamate · .scelta-modo · .web', 'Scegli la modalità (o premi ● web_search): le righe si riscrivono una alla volta al loro posto, a scatti come il terminale; la tabella non cambia altezza. Le stesse sei chiamate decise come agent.ts decide().', 'la tabella è scritta nella pagina per la modalità ask; senza JavaScript spariscono la scelta della modalità e il comando web_search; ridotto: righe subito al loro posto.'],
  ['4. Dati', '.viaggio · .pacco', 'Quando entra in vista la richiesta scorre verso destra e il testo si cifra carattere per carattere (1,6 s) mentre la riga tools resta in chiaro. ↻ la rifà.', 'senza JavaScript il testo resta in chiaro e il tasto ↻ non c\'è; ridotto: il testo è subito cifrato.'],
  ['5. Integrazioni', '.tratto--superficie · .integra · .file--codice', 'Le tre righe + del file settings.json di Zed entrano dal basso sfalsate di 110 ms, verdi come le righe aggiunte del primo schermo. Il tasto di copia copia il JSON intero.', 'senza JavaScript il tasto di copia non c\'è e il JSON è testo da selezionare; ridotto: righe subito al loro posto.'],
  ['6. Modelli e quota', '.tratto--terminale · .quota · .quota__scena · .stato--grande', 'Scegli il modello: rifà la richiesta e il conto giusto (max o lite) scende di uno a ogni giro, con il numero che cade. Il conto va a capo tutto insieme.', 'senza JavaScript spariscono la scelta del modello e ↻; i nomi dei modelli restano nel testo; ridotto: conto finale subito.'],
  ['7. Benchmark', '.tratto--superficie · .banco · .tabella-banco · .barra-cella', 'Le barre della media si riempiono a scatti, una riga dopo l\'altra, con le celle ▰▱ della barra del contesto. Sotto i 40rem la tabella scorre di lato (regione con tabindex, nome dal titolo).', 'senza JavaScript la media resta il numero; ridotto: barre piene subito.'],
  ['8. Domande', '.domande · .domanda', 'Apertura e chiusura con l\'altezza che cresce (400 ms) e cala (300 ms) dove il browser sa animare ::details-content (Chrome); in Firefox e Safari l\'apertura è istantanea. Il cursore _ lampeggia sulla domanda aperta. Una sola aperta alla volta (name="faq").', 'senza JavaScript funziona uguale (details nativo); ridotto: istantanea, cursore fermo.'],
];
const tratti = sezioni.map((sez, i) => {
  const [nome, classi, mov, stati] = SCHEDE[i];
  return `<article class="scheda">
    <h3>${nome} <code>${classi}</code></h3>
    <p class="cat__nota"><strong>Che cosa si muove e perché.</strong> ${mov}</p>
    <p class="cat__nota"><strong>Stati e ripieghi.</strong> ${stati}</p>
    <div class="cat__vivo">
${sez}
    </div>
  </article>`;
});
const pie = `<article class="scheda">
    <h3>9. Piede <code>.piede · .piede__collegamenti</code></h3>
    <p class="cat__nota"><strong>Che cosa si muove e perché.</strong> Niente: il piede sta fermo (i tre riferimenti chiudono con l'invito ripetuto prima dei collegamenti). Il comando ripetuto è lo stesso componente della testata; i collegamenti sono alti quanto un dito.</p>
    <div class="cat__vivo">
${piede}
    </div>
  </article>`;
const blocco = `<!-- tratti:inizio -->\n  ${[...tratti, pie].join('\n  ')}\n<!-- tratti:fine -->`;
let cat = readFileSync('catalogo.html', 'utf8');
cat = cat.replace(/<!-- tratti:inizio -->[\s\S]*<!-- tratti:fine -->/, () => blocco);
writeFileSync('catalogo.html', cat);
console.log(`${sezioni.length} tratti + il piede estratti da index.html`);

// ---------- 2. dispositivi ed esiti ----------
const leggi = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
const matrice = {};
for (const m of ['chromium', 'firefox', 'webkit']) {
  const r = leggi(`prove/completamento/dispositivi/${m}.json`); if (!r) continue;
  for (const d of DISPOSITIVI) {
    const casi = r.risultati.filter((x) => x.dispositivo.nome === d.nome);
    const prov = casi.filter((x) => x.stato === 'passato' || x.stato === 'fallito'), no = casi.filter((x) => x.stato === 'fallito');
    const mancano = casi.filter((x) => x.stato === 'non_eseguito').length, na = casi.filter((x) => x.stato === 'non_applicabile').length;
    const classe = (t) => /^STRETTO th «(Mean time|Total messages)»/.test(t) ? 'tabella' : /^FUORI VISTA/.test(t) ? (/div\.(file|stato)\b/.test(t) ? 'sessione' : 'scena') : 'altro';
    const conti = {tabella: 0, sessione: 0, scena: 0, altro: 0}; const altri = {};
    for (const x of no) for (const p of x.problemi) { const k = classe(p); conti[k]++; if (k === 'altro') { const e = p.split(' ').slice(0, p.startsWith('TASTI') || p.startsWith('TAGLIATO') ? 2 : 1).join(' '); altri[e] = (altri[e] || 0) + 1; } }
    const problemi = Object.values(conti).reduce((a, b) => a + b, 0);
    const dettaglio = [conti.tabella && `${conti.tabella} intestazioni della tabella a due righe`, conti.sessione && `${conti.sessione} sessione sotto la piega`, conti.scena && `${conti.scena} scena più alta dello schermo`, ...Object.entries(altri).map(([k, v]) => `${v} ${k}`)].filter(Boolean).join(', ');
    matrice[d.nome] ??= {};
    matrice[d.nome][m] = mancano === casi.length ? {stato: 'non_eseguito', testo: 'non eseguito'}
      : conti.altro ? {stato: 'difetti', testo: `${problemi} segnalazioni in ${prov.length} casi: ${dettaglio}`}
      : problemi ? {stato: 'note', testo: `${problemi} segnalazioni note (${dettaglio}) in ${prov.length} casi${na ? `, ${na} stati assenti` : ''}`}
      : {stato: 'ok', testo: `${prov.length} casi puliti${na ? `, ${na} stati assenti a questa misura` : ''}${mancano ? `, ${mancano} non eseguiti` : ''}`};
  }
}
const riepilogo = leggi('prove/completamento/riepilogo.json') || [];
writeFileSync('catalogo-prove.js', `// Generato da lavoro/genera-catalogo.mjs il ${new Date().toISOString()} dai log delle corse: non modificare a mano.\nwindow.PROVE = ${JSON.stringify({dispositivi: DISPOSITIVI, matrice, riepilogo}, null, 1)};\n`);
console.log(`catalogo-prove.js: ${DISPOSITIVI.length} dispositivi, matrice per ${Object.keys(matrice).length}, ${riepilogo.length} righe di riepilogo`);
