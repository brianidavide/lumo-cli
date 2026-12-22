// Genera ciò che nel catalogo non si scrive a mano (incarico 11):
//   1. i tratti della pagina, estratti dal codice vero di index.html, tra <!-- tratti:inizio --> e <!-- tratti:fine -->;
//   2. catalogo-prove.js: i quindici dispositivi di dispositivi.mjs della skill e gli esiti dai log delle corse
//      (prove/completamento/dispositivi/<motore>.json e prove/completamento/riepilogo.json).
// Uso (dalla cartella del percorso): [PROVE=prove/lingue-seo] node lavoro/genera-catalogo.mjs
//   PROVE: la cartella delle prove da leggere (dispositivi/<motore>.json, riepilogo.json, riepilogo-lingue.json); predefinita prove/completamento
import {existsSync, readFileSync, writeFileSync, copyFileSync, mkdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {DISPOSITIVI} = await import(pathToFileURL(`${SKILL}/dispositivi.mjs`).href);

// ---------- 1. i tratti ----------
const PROVE = process.env.PROVE || 'prove/completamento';
const html = readFileSync('index.html', 'utf8');
const sezioni = [...html.matchAll(/<section class="tratto[^>]*data-tratto>[\s\S]*?<\/section>/g)].map((m) => m[0]);
const piede = html.match(/<footer class="piede">[\s\S]*?<\/footer>/)[0];
const SCHEDE = [ // incarico 20: l'ordine nuovo della pagina (install, benchmark, avvio, permessi, modelli, dati, integrazioni, domande)
  ['1. Installazione', '.tratto--terminale · .schede', 'Cambio di scheda: il pannello entra in 400 ms dal basso con la curva di entrata (Tailscale: schede in 150 ms). Frecce, Home e Fine fra le schede; Tab porta al pannello.', 'tre schede (riposo, scelta, fuoco); senza JavaScript le tre vie stanno una sotto l\'altra e le schede spariscono; ridotto: cambio istantaneo.'],
  ['2. Benchmark', '.tratto--superficie · .banco · .finestra--classifica · .classifica · .barra · .scelta-giudice · .metodo · .compiti · .storia · .lavoro · .perde · .tappe · [data-richiudi]', 'All\'arrivo le 40 celle di ogni barra si riempiono a scatti (1040 ms, 40 battute), una riga dopo l\'altra, poi sfumano i segni dei due giudici (| Claude Code, ¦ Codex). Scegli un giudice (clic, tocco, frecce): le barre vanno al suo voto, il voto si riscrive e le righe si riordinano scorrendo (FLIP, 400 ms). La riga di lumo-cli ha il fondo <code>--colore-evidenza</code>. Nella tabella per compito ▲ segna il voto migliore della riga e una barra sotto ogni voto ne dà la misura: si legge senza colore. Numeri, versione provata e roadmap (fatto ✓, in corso ◐, previsto ○, con i colori dell\'aggiunta e della domanda) vengono da site/assets/benchmark.json; se il testo di uno stato manca la riga ha il solo segno. La storia (incarico 25) mette in fila il voto alla cieca di ogni versione provata (benchmark.json → history) con la stessa barra a celle della classifica, ferma: l\'ultima versione è viola come la riga di lumo-cli, e una nota dice che ogni voto viene dalla sua serie. Ogni frase con una parola in linea dentro (<code>lumo-cli</code>, parole con il trattino) sta in un elemento solo: in una griglia ogni pezzo sarebbe un elemento a sé.', 'selettore: riposo, scelto (aria-checked), fuoco; il giudice non scelto resta a opacità 0,3; con un giudice solo la posizione media (dei due giudici) e la sua intestazione si nascondono; senza JavaScript le barre sono piene; ridotto: barre piene, righe subito al loro posto. Al telefono (sotto i 40rem) «come misuriamo» resta aperto (incarico 25); la tabella per compito e la roadmap sono chiuse: il loro titolo è un tasto ▸ con il numero delle voci, si aprono in 400 ms e si chiudono sfumando in 300 ms; la legenda dei giudici la fanno i tasti del selettore.'],
  ['3. Prima sessione (passi + comandi)', '.avvio · .passi · .comandi · kbd · .riga-comando--sessione · [data-richiudi]', 'I passi numerati e l\'elenco di comandi stanno fermi; al computer il terminale resta fermo (sticky, sotto la testata) e stampa una riga ogni 110 ms, con una pausa su «Waiting…». Al telefono il terminale e i comandi del lavoro sono chiusi sotto due tasti ▸; il terminale stampa quando lo si apre.', 'senza JavaScript e ridotto: il terminale è tutto scritto e aperto. I comandi di sessione (dentro lumo-cli) hanno il segno › al posto di $.'],
  ['4. Permessi', '.tratto--terminale · .permessi · .modi · .chiamate · .scelta-modo · .web · .permessi__limite · .comandi--permessi', 'Scegli la modalità (o premi ● web_search): le righe si riscrivono una alla volta al loro posto, a scatti come il terminale; la tabella non cambia altezza. Sotto le modalità il limite («non è una sandbox») in evidenza e un elenco compatto: azioni segnalate, contenuto esterno, tasto s, precedenza delle regole, lumo-cli trust.', 'al telefono si legge solo la modalità scelta, la frase che invita a provare sparisce (la fa la barra della finestra) e l\'elenco è chiuso sotto un tasto ▸; senza JavaScript tutto aperto, spariscono la scelta della modalità e web_search; ridotto: righe subito al loro posto.'],
  ['5. Modelli e quota (tabella + comandi)', '.tratto--superficie · .quota · .quota__colonna · .quota__scena · .modelli · .modelli__scegli · .quota__testo · .comandi · .stato--grande', 'Scegli il modello nella scena o toccando il suo nome nella tabella (○/●, aria-pressed): la riga si accende (fondo <code>--colore-evidenza</code>), la richiesta si rifà e il conto giusto (max o lite) scende di uno a ogni giro. Al computer la scena resta ferma accanto alla tabella.', 'al telefono la tabella è l\'unica scelta (i cinque tasti della scena spariscono), nome e conto in una riga e l\'uso sotto; i comandi e i limiti sono chiusi sotto un tasto ▸; senza JavaScript la tabella dice quale conto usa ogni modello; ridotto: conto finale subito.'],
  ['6. Dati', '.avviso · .viaggio · .pacco · .pacco__legenda · .apri', 'In cima l\'avviso su --provider, con il ! giallo delle domande del terminale. Il diagramma dice già a riposo che cosa è cifrato (riga piena, verde) e che cosa no (riga tratteggiata, gialla) con una legenda dello stesso segno; quando entra in vista la richiesta scorre verso destra e si cifra carattere per carattere (1,6 s). Sotto ogni parte una riga: resta sul disco, va a Lumo. Le sessioni salvate e gli altri fornitori sono in due dettagli richiudibili.', 'senza JavaScript il testo resta in chiaro e il tasto ↻ non c\'è; i dettagli sono nativi; ridotto: il testo è subito cifrato. Al telefono la freccia va in giù.'],
  ['7. Integrazioni (comandi)', '.tratto--superficie · .integra · .comandi · .file--codice', 'Il plugin di Claude Code e i server MCP come elenco di comandi da copiare. Le tre righe + del file settings.json di Zed entrano dal basso sfalsate di 110 ms, verdi come le righe aggiunte del primo schermo.', 'al telefono i comandi e la parte di Zed sono chiusi sotto due tasti ▸; senza JavaScript tutto aperto e il testo si seleziona; ridotto: righe subito al loro posto.'],
  ['8. Domande', '.domande · .domanda', 'Undici domande richiudibili (incarico 26): costo, password Proton, token, Proton, aggiornamento, modello locale, immagini, limiti, sicurezza, Windows, confronto. Apertura e chiusura con l\'altezza che cresce (400 ms) e cala (300 ms) dove il browser sa animare ::details-content (Chrome). Il cursore _ lampeggia sulla domanda aperta. Una sola aperta alla volta (name="faq").', 'senza JavaScript funziona uguale (details nativo); ridotto: istantanea, cursore fermo.'],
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
    <p class="cat__nota"><strong>Che cosa si muove e perché.</strong> Niente: il piede sta fermo (i tre riferimenti chiudono con l'invito ripetuto prima dei collegamenti). Il comando ripetuto è lo stesso componente della testata; il gattino apre la riga dei collegamenti, alti quanto un dito (al telefono in due colonne). Il paragrafo sulle versioni è passato nella domanda «come aggiorno».</p>
    <p class="cat__nota"><strong>Stati e ripieghi.</strong> Le colonne dei collegamenti al telefono sono quante ne stanno: ognuna larga almeno la parola più lunga della lingua (<code>--colonna</code>, in em del carattere piccolo, scritta dalla build con le larghezze di Inter). Se due non ci stanno (da, de, nl, sv… a 320-390 px, o con il testo ingrandito) i collegamenti vanno in una colonna sola accanto al gattino e nessuna parola esce dalla sua cella.</p>
    <div class="cat__vivo">
${piede}
    </div>
  </article>`;
const blocco = `<!-- tratti:inizio -->\n  ${[...tratti, pie].join('\n  ')}\n<!-- tratti:fine -->`;
// la sessione viva del catalogo è quella della pagina (stesse righe, stessi tasti, stesse etichette), tolte le classi dell'arrivo
const sessioneVera = html.match(/<div class="sessione entra"[^>]*>[\s\S]*?\n  <\/div>(?=\n<\/section>)/)[0].replace('class="sessione entra" style="--i:2"', 'class="sessione cat__sessione"');
let cat = readFileSync('catalogo.html', 'utf8');
cat = cat.replace(/<!-- sessione:inizio -->[\s\S]*<!-- sessione:fine -->/, () => `<!-- sessione:inizio -->\n  ${sessioneVera}\n  <!-- sessione:fine -->`);
cat = cat.replace(/<!-- tratti:inizio -->[\s\S]*<!-- tratti:fine -->/, () => blocco);
writeFileSync('catalogo.html', cat);
console.log(`${sezioni.length} tratti + il piede estratti da index.html`);

// ---------- 2. dispositivi ed esiti ----------
const leggi = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
const matrice = {};
for (const m of ['chromium', 'firefox', 'webkit']) {
  const r = leggi(`${PROVE}/dispositivi/${m}.json`); if (!r) continue;
  for (const d of DISPOSITIVI) {
    const casi = r.risultati.filter((x) => x.dispositivo.nome === d.nome);
    const prov = casi.filter((x) => x.stato === 'passato' || x.stato === 'fallito'), no = casi.filter((x) => x.stato === 'fallito');
    const mancano = casi.filter((x) => x.stato === 'non_eseguito').length, na = casi.filter((x) => x.stato === 'non_applicabile').length;
    const classe = (t) => /^STRETTO th/.test(t) ? 'tabella' : /^FUORI VISTA/.test(t) ? (/div\.(file|stato)\b/.test(t) ? 'sessione' : 'scena') : 'altro';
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
const riepilogo = leggi(`${PROVE}/riepilogo.json`) || [];
writeFileSync('catalogo-prove.js', `// Generato da lavoro/genera-catalogo.mjs il ${new Date().toISOString()} dai log delle corse: non modificare a mano.\nwindow.PROVE = ${JSON.stringify({dispositivi: DISPOSITIVI, matrice, riepilogo}, null, 1)};\n`);
console.log(`catalogo-prove.js: ${DISPOSITIVI.length} dispositivi, matrice per ${Object.keys(matrice).length}, ${riepilogo.length} righe di riepilogo`);

// ---------- 3. lingue e pubblicazione (incarico 13): dal rapporto della build e dagli esiti delle prove delle lingue ----
const rapporto = leggi(process.env.RAPPORTO || 'prove/lingue-seo/build/rapporto.json'); // RAPPORTO: il rapporto della build da leggere (incarico 22: revisione-2026-12-21/costruzione/esiti/rapporto-build.json)
const lingueProve = leggi(`${PROVE}/riepilogo-lingue.json`) || [];
if (rapporto) {
  const AUTONIMI = {bg: 'български', cs: 'čeština', da: 'dansk', de: 'Deutsch', el: 'Ελληνικά', en: 'English', es: 'español', et: 'eesti', fi: 'suomi', fr: 'français', ga: 'Gaeilge', hr: 'hrvatski', hu: 'magyar', it: 'italiano', lt: 'lietuvių', lv: 'latviešu', mt: 'Malti', nl: 'Nederlands', pl: 'polski', pt: 'português', ro: 'română', sk: 'slovenčina', sl: 'slovenščina', sv: 'svenska'};
  const righe = Object.keys(AUTONIMI).map((k) => { const v = rapporto.lingue[k] || {stato: 'non costruita'}; return `<tr><td><code>${k}</code></td><td lang="${k}">${AUTONIMI[k]}</td><td>${v.stato}${v.motivi ? ' — ' + v.motivi.slice(0, 2).join('; ') : ''}</td><td>${(v.avvisi || []).length || '—'}</td></tr>`; }).join('');
  const prove = lingueProve.map((r) => `<tr><td>${r.prova}</td><td>${r.motore}</td><td>${r.esito}</td><td><code>${r.dove}</code></td></tr>`).join('');
  if (existsSync('../../site/assets/og.png')) { mkdirSync('prove/lingue-seo/build', {recursive: true}); copyFileSync('../../site/assets/og.png', 'prove/lingue-seo/build/og.png'); }
  const sez = `<!-- lingue:inizio -->
<section id="lingue-pubblicazione" class="cat__parte">
  <h2>Lingue e pubblicazione</h2>
  <p class="cat__nota">Il sito pubblicabile è in <code>site/</code>, costruito da <code>lavoro/site-build.mjs</code> con gli stessi componenti, token e script di questa pagina: l'inglese in <code>/</code> (x-default) e una pagina per lingua in <code>/&lt;codice&gt;/</code>. Una lingua si pubblica solo se la sua cartella di testi è completa e della stessa forma dell'inglese; altrimenti resta nell'elenco come testo spento (<code>.lingua__spenta</code>). Rapporto della build del ${String(rapporto.creato).slice(0, 10)}: <code>prove/lingue-seo/build/rapporto.json</code>.</p>
  <div class="tabella-scorre"><table class="tabella"><thead><tr><th>Codice</th><th>Lingua</th><th>Stato</th><th>Avvisi</th></tr></thead><tbody>${righe}</tbody></table></div>
  ${prove ? `<h3>Prove delle lingue</h3><div class="tabella-scorre"><table class="tabella"><thead><tr><th>Prova</th><th>Motore</th><th>Esito</th><th>Dove</th></tr></thead><tbody>${prove}</tbody></table></div>` : ''}
  <h3>Immagine per le anteprime (Open Graph e Twitter Card, 1200×630)</h3>
  <p class="cat__nota">Una sola immagine in inglese per tutte le lingue, fatta dalla pagina vera (stessi caratteri, stessi token, il banner del terminale con il gattino): <code>site/assets/og.png</code>, rifatta con <code>--og</code>. Il testo alternativo viene da <code>seo.json</code> di ogni lingua (<code>og_image_alt</code>).</p>
  <figure><img src="prove/lingue-seo/build/og.png" width="600" height="315" alt="L'immagine delle anteprime: il titolo «lumo-cli, an unofficial terminal agent for Proton Lumo» e il terminale con il banner del gattino" style="max-width:100%;height:auto;border:1px solid var(--colore-bordo)"><figcaption>assets/og.png</figcaption></figure>
</section>
<!-- lingue:fine -->`;
  let cat2 = readFileSync('catalogo.html', 'utf8');
  if (/<!-- lingue:inizio -->/.test(cat2)) cat2 = cat2.replace(/<!-- lingue:inizio -->[\s\S]*<!-- lingue:fine -->/, () => sez);
  else cat2 = cat2.replace('<section id="token" class="cat__parte">', () => sez + '\n\n<section id="token" class="cat__parte">');
  writeFileSync('catalogo.html', cat2);
  console.log(`lingue: ${Object.keys(AUTONIMI).length} righe, ${lingueProve.length} righe di prove`);
}
