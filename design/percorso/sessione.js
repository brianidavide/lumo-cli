// La sessione del primo schermo: una ricostruzione fedele all'uscita di lumo-cli 0.12.0 (screen.ts, text.ts, main.ts,
// agent.ts), dichiarata come esempio dal suo titolo. Nessuna risposta di Lumo è inventata: si mostrano solo le righe che
// il programma stampa da sé (strumenti, diff, domanda, esito). Senza script resta la scena ferma scritta nell'HTML.
(() => {
  const radice = document.documentElement;
  const css = getComputedStyle(radice);
  const ms = (nome) => parseFloat(css.getPropertyValue(nome)) || 0;
  const tempi = { battuta: ms('--battuta'), riga: ms('--pausa-riga'), pensiero: ms('--pausa-pensiero') };
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');

  // ---- selettore della lingua (funziona anche senza la sessione) ----
  for (const lingua of document.querySelectorAll('.lingua')) {
    const pulsante = lingua.querySelector('.lingua__pulsante');
    const apri = (si) => { lingua.dataset.aperto = String(si); pulsante.setAttribute('aria-expanded', String(si)); };
    pulsante.addEventListener('click', () => apri(lingua.dataset.aperto !== 'true'));
    lingua.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lingua.dataset.aperto === 'true') { apri(false); pulsante.focus(); } });
    document.addEventListener('click', (e) => { if (!lingua.contains(e.target)) apri(false); });
    lingua.addEventListener('focusout', (e) => { if (!lingua.contains(e.relatedTarget)) apri(false); });
    // il cambio di lingua tiene la destinazione: la sezione che si sta leggendo ha lo stesso indirizzo (#permissionstitle…) in ogni lingua
    lingua.querySelectorAll('a[href]:not([aria-current])').forEach((a) => a.addEventListener('click', () => { if (location.hash) a.hash = location.hash; }));
  }

  const s = document.querySelector('[data-sessione]');
  if (!s) { requestAnimationFrame(() => radice.classList.add('pronta')); return; }
  const righe = s.querySelector('[data-righe]');
  const banner = s.querySelector('.banner');
  const stato = s.querySelector('.stato');
  const file = s.querySelector('[data-file]');
  const ripeti = s.querySelector('.ripeti');
  const modo = s.querySelector('[data-modo]');
  const tasti = [...s.querySelectorAll('[data-tasti] [data-r]')]; // la riga dei tasti al telefono (decisione 7)
  const tastoModo = s.querySelector('[data-tasto-modo]');
  const accendiTasti = (si) => tasti.forEach((b) => { b.disabled = !si; b.removeAttribute('aria-pressed'); });
  const voce = document.createElement('p');
  voce.className = 'solo-lettori'; voce.setAttribute('aria-live', 'polite');
  s.append(voce);
  const schermo = s.querySelector('.schermo');
  schermo.removeAttribute('aria-live');
  const titolo = s.querySelector('.finestra__titolo');
  if (titolo) { titolo.id ||= 'sessione-titolo'; schermo.setAttribute('aria-labelledby', titolo.id); }
  schermo.setAttribute('role', 'group'); schermo.tabIndex = 0; // la tappa della tastiera, vedi sotto
  file.removeAttribute('aria-live');
  modo.disabled = false; // senza lo script la modalità è testo, non un comando che non risponde (html:not(.js) in componenti.css)

  // Al telefono la riga dei tasti è il comando per rispondere (grande, con il suo nome e il suo stato). Le lettere dentro la
  // frase restano da vedere e da toccare, ma non si offrono una seconda volta a chi usa un lettore di schermo o la tastiera;
  // lo stesso per la modalità nella riga di stato, che la riga dei tasti ha già. Al computer la riga dei tasti non c'è.
  const telefono = matchMedia('(max-width: 39.99rem)');
  let rigaDomanda = null;
  const nascondi = (el, si) => { if (si) el.setAttribute('aria-hidden', 'true'); else el.removeAttribute('aria-hidden'); };
  const sincronizza = () => {
    const si = telefono.matches;
    if (rigaDomanda) { nascondi(rigaDomanda, si); rigaDomanda.querySelectorAll('.tasto').forEach((b) => { if (si) b.tabIndex = -1; else b.removeAttribute('tabindex'); }); }
    nascondi(modo, si); if (si) modo.tabIndex = -1; else modo.removeAttribute('tabindex');
  };
  telefono.addEventListener('change', sincronizza);
  sincronizza();

  const MODI = ['ask', 'auto-edit', 'yolo', 'plan']; // agent.ts, PERMISSION_MODES: l'ordine di Maiusc+Tab
  let modoOra = 'ask';
  let giro = 0;
  let attesa = null; // la domanda aperta

  // La scena sta scritta nell'HTML, dai blocchi di testo della pagina (example.edit): la richiesta, le righe del programma e la domanda
  // si leggono da lì, così in ogni lingua la scena e il testo sono lo stesso testo. Le etichette della modalità vengono da demo.mode.
  const SCENA = [...righe.children].map((p) => ({ classe: [...p.classList].filter((c) => c.startsWith('t-')).join(' '), testo: p.textContent, html: p.innerHTML }));
  const PROMPT = righe.querySelector('[data-prompt]').textContent;
  const NOME = (SCENA[3].testo.match(/^●\s*(.+)$/) || [])[1] || 'edit README.md'; // «edit README.md»
  const FILE = NOME.split(/\s+/).slice(1).join(' ');
  const ETICHETTE = JSON.parse(s.dataset.etichetteModo || '{}');
  const etichetta = (m) => ETICHETTE[m] || `mode ${m}`;
  const FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']; // screen.ts, Spinner

  // La scena non va avanti in una scheda in secondo piano (i timer rallentano a uno al secondo e la scena arriverebbe a metà
  // quando si torna): aspetta di essere vista. Chi arriva sul terminale con la tastiera trova la domanda già pronta: le
  // attese in corso finiscono subito e le altre non ci sono (affretta).
  let veloce = false;
  const attese = new Set();
  const visibile = () => document.hidden ? new Promise((r) => document.addEventListener('visibilitychange', () => r(), { once: true })).then(visibile) : Promise.resolve();
  const dormi = async (t) => {
    await visibile();
    if (ridotto.matches || veloce) return;
    await new Promise((r) => { const fine = () => { clearTimeout(id); attese.delete(fine); r(); }; const id = setTimeout(fine, t); attese.add(fine); });
    await visibile();
  };
  const affretta = () => { veloce = true; [...attese].forEach((f) => f()); };
  const riga = (classe, html) => { const p = document.createElement('p'); p.className = `riga ${classe || ''}`; p.innerHTML = html; righe.append(p); return p; };
  const esc = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

  async function scrivi(n) {
    const p = riga('', '<span class="t-violetto">›</span> <span data-prompt></span><span class="cursore" aria-hidden="true">_</span>');
    const dove = p.querySelector('[data-prompt]');
    if (ridotto.matches || veloce) { dove.textContent = PROMPT; }
    else for (const ch of PROMPT) { if (n !== giro) return null; dove.textContent += ch; await dormi(tempi.battuta); }
    p.querySelector('.cursore').remove();
    return p;
  }

  async function pensa(n, etichetta, durata) {
    const p = riga('', '');
    const inizio = performance.now();
    let i = 0;
    const disegna = () => { const sec = Math.floor((performance.now() - inizio) / 1000); p.innerHTML = `<span class="t-violetto">${FRAMES[i % FRAMES.length]}</span> <span class="t-debole">${esc(etichetta)} · ${sec}s · Ctrl+C to stop</span>`; i++; };
    disegna();
    const t = setInterval(disegna, 100); // screen.ts: un fotogramma ogni 100 ms
    await dormi(durata);
    clearInterval(t); p.remove();
    return n === giro;
  }

  async function stampa(n, voci) {
    for (const [classe, testo] of voci) { if (n !== giro) return false; riga(classe, esc(testo)); await dormi(tempi.riga); }
    return n === giro;
  }

  function cambiaFile(si) {
    file.dataset.cambiato = String(si);
    delete file.dataset.fermo;
    file.querySelector('.file__riga--prima').setAttribute('aria-hidden', String(si));
    file.querySelector('.file__riga--dopo').setAttribute('aria-hidden', String(!si));
    if (si) setTimeout(() => { if (file.dataset.cambiato === "true") file.dataset.fermo = "true"; }, ridotto.matches ? 0 : ms("--durata-traccia"));
  }

  function nuovoPrompt() {
    riga('', '<span class="t-violetto">›</span> <span class="cursore" aria-hidden="true">_</span>');
    ripeti.hidden = false;
  }

  function domanda(n) {
    // la riga scritta nell'HTML, con ogni [lettera] fatta pulsante: il testo del programma resta intero
    const html = SCENA[7].html.replace(/<span class="cursore"[^>]*>_<\/span>\s*$/, '').replace(/\[([ynafs])\]/g, '[<button class="tasto" type="button" data-r="$1">$1</button>]');
    const p = riga('', `${html}<span data-eco></span><span class="cursore" aria-hidden="true">_</span>`);
    voce.textContent = `Allow ${NOME} ? ${[...p.querySelectorAll('.tasto')].map((b) => b.dataset.r).join(', ')}`;
    attesa = (r) => rispondi(n, p, r);
    veloce = false; rigaDomanda = p; sincronizza();
    accendiTasti(true);
    p.querySelectorAll('.tasto').forEach((b) => b.addEventListener('click', () => attesa && attesa(b.dataset.r)));
  }

  async function rispondi(n, p, r) {
    if (n !== giro) return;
    attesa = null;
    p.querySelector('[data-eco]').textContent = r;
    p.querySelector('.cursore').remove();
    const daTasto = document.activeElement && document.activeElement.closest && document.activeElement.closest('.tasto, .tasti__tasto');
    p.querySelectorAll('.tasto').forEach((b) => { b.disabled = true; if (b.dataset.r === r) b.setAttribute('aria-pressed', 'true'); });
    accendiTasti(false); tasti.forEach((b) => { if (b.dataset.r === r) b.setAttribute('aria-pressed', 'true'); });
    if (r === 'n') { riga('t-rimozione', '  The user denied this action.'); voce.textContent = 'The user denied this action.'; } // agent.ts
    else {
      // main.ts: «s» salva la regola e dice dove (riga attenuata), poi l'azione si esegue come con «y»
      if (r === 's') riga('t-debole', `saved "Edit(${FILE})" in ~/project/.lumo/settings.local.json`);
      riga('t-debole', `  Edited ${FILE} (1 replacement)`); cambiaFile(true); voce.textContent = `Edited ${FILE} (1 replacement)`; // files.ts
    }
    await dormi(tempi.riga);
    if (n === giro) { nuovoPrompt(); if (daTasto) ripeti.focus({ preventScroll: true }); } // il fuoco non cade nel vuoto (giudizio, problema 10)
  }

  async function gioca(arrivo = false) {
    const n = ++giro;
    attesa = null; rigaDomanda = null;
    veloce = schermo.matches(':focus-within') && schermo.matches(':focus-visible'); // chi è già sul terminale con la tastiera non aspetta la scrittura
    righe.replaceChildren();
    ripeti.hidden = true;
    accendiTasti(false);
    cambiaFile(false);
    if (arrivo) {
      banner.dataset.nascosta = 'true'; stato.dataset.nascosta = 'true';
      await dormi(tempi.riga * 4);
      delete banner.dataset.nascosta; await dormi(tempi.riga);
      delete stato.dataset.nascosta; await dormi(tempi.riga * 3);
    }
    if (!(await scrivi(n))) return;
    if (!(await pensa(n, 'thinking', tempi.pensiero))) return;
    const voci = (...i) => i.map((k) => [SCENA[k].classe, SCENA[k].testo]);
    if (!(await stampa(n, voci(1, 2)))) return;
    if (!(await pensa(n, 'thinking', tempi.pensiero * 0.7))) return;
    if (!(await stampa(n, voci(3)))) return;
    if (modoOra === 'ask') {
      // main.ts printChange e approvalQuestion: il diff, poi la domanda
      if (!(await stampa(n, voci(4, 5, 6)))) return;
      domanda(n);
    } else if (modoOra === 'plan') {
      riga('t-rimozione', '  Plan mode: this action is not allowed. Propose it in your plan instead.'); // agent.ts decide()
      voce.textContent = 'Plan mode: this action is not allowed.';
      await dormi(tempi.riga); if (n === giro) nuovoPrompt();
    } else {
      riga('t-debole', `  Edited ${FILE} (1 replacement)`); cambiaFile(true); // auto-edit e yolo: nessuna domanda per una modifica ordinaria
      voce.textContent = `Edited ${FILE} (1 replacement)`;
      await dormi(tempi.riga); if (n === giro) nuovoPrompt();
    }
  }

  modo.addEventListener('click', () => {
    modoOra = MODI[(MODI.indexOf(modoOra) + 1) % MODI.length];
    modo.querySelector('.modo__nome').textContent = modoOra;
    modo.setAttribute('aria-label', `mode ${modoOra} (⇧⇥): ${etichetta(modoOra)}`); // il nome contiene il testo che si vede («mode ask (⇧⇥)»), poi dice che cosa fa il comando (demo.mode)
    if (tastoModo) tastoModo.setAttribute('aria-label', etichetta(modoOra));
    s.querySelectorAll('[data-modo-banner]').forEach((e) => { e.textContent = modoOra; });
    modo.dataset.cambiato = 'false'; void modo.offsetWidth; modo.dataset.cambiato = 'true';
    gioca();
  });
  ripeti.addEventListener('click', () => gioca());
  // Il terminale è una tappa della tastiera: i tasti della domanda nascono con la domanda, e chi avanza con Tab li troverebbe
  // dopo averli passati. Arrivare sul terminale con la tastiera porta la scena alla domanda (con il mouse non succede).
  schermo.addEventListener('focusin', () => { if (!attesa && schermo.matches(':focus-visible')) affretta(); });
  tasti.forEach((b) => b.addEventListener('click', () => attesa && attesa(b.dataset.r)));
  if (tastoModo) { tastoModo.disabled = false; tastoModo.addEventListener('click', () => modo.click()); }
  document.addEventListener('keydown', (e) => {
    if (!attesa || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    const k = e.key.toLowerCase();
    if (['y', 'n', 'a', 'f', 's'].includes(k)) { e.preventDefault(); attesa(k); }
  });

  // per il catalogo: gli stessi movimenti, ripetibili
  window.lumoSessione = { arrivo: () => gioca(true), rispondi: (k) => attesa && attesa(k), modo: () => modo.click(), attende: () => Boolean(attesa) };

  const parti = () => { radice.classList.add('pronta'); gioca(true); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(parti));
})();
