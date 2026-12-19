// La pagina sotto il primo schermo (incarico 09). Ogni scena parte quando entra in vista e si può rifare.
// Le righe del terminale sono quelle che lumo-cli 0.12.0 stampa (main.ts, agent.ts, guard.ts, files.ts): esempi dichiarati.
// Senza script: tutto il contenuto è nell'HTML, fermo e leggibile.
(() => {
  const css = getComputedStyle(document.documentElement);
  const ms = (nome) => parseFloat(css.getPropertyValue(nome)) || 0;
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  // una scena non va avanti in una scheda in secondo piano (i timer rallentano a uno al secondo): aspetta di essere vista
  const visibile = () => document.hidden ? new Promise((r) => document.addEventListener('visibilitychange', () => r(), { once: true })).then(visibile) : Promise.resolve();
  const dormi = async (t) => { await visibile(); await new Promise((r) => setTimeout(r, ridotto.matches ? 0 : t)); await visibile(); };
  const T = { riga: ms('--pausa-riga'), battuta: ms('--battuta'), pensiero: ms('--pausa-pensiero'), vista: ms('--ritardo-vista'), viaggio: ms('--durata-viaggio') };

  // ---- quando una scena entra in vista ----
  const inVista = (el, fn, soglia = 0.35) => {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const o = new IntersectionObserver((voci) => { for (const v of voci) if (v.isIntersecting) { o.disconnect(); setTimeout(fn, ridotto.matches ? 0 : T.vista); } }, { threshold: soglia });
    o.observe(el);
  };
  for (const t of document.querySelectorAll('[data-tratto]')) { t.dataset.visto = 'false'; inVista(t, () => { t.dataset.visto = 'true'; }, 0.15); }

  // ---- menu delle sezioni (sotto i 64rem) ----
  for (const menu of document.querySelectorAll('.menu')) {
    const b = menu.querySelector('.menu__pulsante');
    const apri = (si) => { menu.dataset.aperto = String(si); b.setAttribute('aria-expanded', String(si)); };
    b.addEventListener('click', () => apri(menu.dataset.aperto !== 'true'));
    menu.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.dataset.aperto === 'true') { apri(false); b.focus(); } });
    document.addEventListener('click', (e) => { if (!menu.contains(e.target)) apri(false); });
    menu.addEventListener('focusout', (e) => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) apri(false); });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => apri(false)));
  }

  // ---- gruppi a scelta unica con le frecce (schede, modalità, modelli) ----
  const frecce = (voci, scegli) => voci.forEach((v, i) => v.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let j = null;
    if (d) j = (i + d + voci.length) % voci.length; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = voci.length - 1;
    if (j === null) return;
    e.preventDefault(); scegli(voci[j]); voci[j].focus();
  }));

  // ---- 1. installazione: schede ----
  for (const box of document.querySelectorAll('[data-schede]')) {
    const schede = [...box.querySelectorAll('[role="tab"]')];
    const scegli = (s) => schede.forEach((x) => {
      const si = x === s;
      x.setAttribute('aria-selected', String(si)); x.tabIndex = si ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !si;
    });
    schede.forEach((s) => s.addEventListener('click', () => scegli(s)));
    frecce(schede, scegli);
    scegli(schede[0]);
  }

  // ---- 2. prima sessione: il terminale stampa il passo che si sta leggendo ----
  const avvio = document.querySelector('[data-avvio]');
  if (avvio) {
    const righe = [...avvio.querySelectorAll('[data-avvio-schermo] .riga')];
    const fine = { login: 10, status: 15, lavoro: 15 }; // righe stampate fino a quel passo
    let fatte = 0; let meta = 0; let gira = false;
    righe.forEach((r) => { r.dataset.stampata = 'false'; });
    const avanza = async () => {
      if (gira) return; gira = true;
      while (fatte < meta) {
        righe[fatte].dataset.stampata = 'true';
        const testo = righe[fatte].textContent;
        fatte++;
        await dormi(/Waiting/.test(testo) ? T.pensiero * 1.5 : T.riga);
      }
      gira = false;
    };
    const verso = (n) => { if (n > meta) { meta = n; avanza(); } };
    const passi = [...document.querySelectorAll('[data-passo-avvio]')];
    if (matchMedia('(min-width: 64rem)').matches && 'IntersectionObserver' in window) {
      // la prima riga si stampa all'ingresso del tratto (decisione 3): finché il primo passo non arriva nella fascia di mezzo il terminale non è una finestra vuota
      inVista(avvio.closest('[data-tratto]'), () => verso(1), 0.1);
      const o = new IntersectionObserver((voci) => { for (const v of voci) if (v.isIntersecting) verso(fine[v.target.dataset.passoAvvio]); }, { rootMargin: '-35% 0px -45% 0px' });
      passi.forEach((p) => o.observe(p));
      // il fuoco che entra in un passo lo rivela: la tastiera non passa dalla fascia di mezzo dello schermo
      passi.forEach((p) => p.addEventListener('focusin', () => verso(fine[p.dataset.passoAvvio])));
    } else inVista(avvio, () => verso(righe.length));
    // con il movimento ridotto non c'è niente da accompagnare: il terminale è già tutto scritto
    const tutto = () => { if (ridotto.matches) verso(righe.length); };
    ridotto.addEventListener('change', tutto); tutto();
  }

  // ---- 3. permessi: le stesse chiamate in ogni modalità, decise come in agent.ts decide() (v0.12.1 e dopo) ----
  const perm = document.querySelector('[data-permessi]');
  if (perm) {
    const chiamate = [...perm.querySelectorAll('.chiamata')];
    const modi = [...perm.querySelectorAll('[data-imposta]')];
    const testoModi = [...document.querySelectorAll('[data-modi-testo] [data-per]')];
    const web = perm.querySelector('[data-web]');
    let modo = 'ask'; let esterno = false; let giro = 0;
    const decide = (c) => {
      const lettura = 'solaLettura' in c.dataset; const esegue = 'esegue' in c.dataset; const rischio = c.dataset.rischio;
      if (modo === 'plan' && !lettura) return { tipo: 'deny', testo: 'Plan mode: this action is not allowed. Propose it in your plan instead.' };
      // yolo (da v0.12.1): non chiede niente; un'azione a rischio è solo segnata, come in output/text.ts
      if (modo === 'yolo') return { tipo: 'allow', segno: rischio };
      if (rischio) return { tipo: 'ask', perche: rischio };
      if (lettura) return { tipo: 'allow' };
      if (esterno && modo === 'auto-edit') return { tipo: 'ask', perche: 'the conversation contains content from outside (web or files outside the project)' };
      if (modo === 'auto-edit' && !esegue) return { tipo: 'allow' };
      return { tipo: 'ask' };
    };
    const scrivi = (c) => {
      const d = decide(c); const e = c.querySelector('[data-esito]'); const nome = c.querySelector('.chiamata__nome').textContent;
      e.dataset.tipo = d.tipo;
      if (d.tipo === 'allow') {
        e.textContent = `● ${nome}`;
        if (d.segno) { const r = document.createElement('span'); r.className = 't-domanda'; r.style.display = 'block'; r.textContent = `  ⎿ ! yolo: not asked (${d.segno})`; e.append(r); }
      }
      else if (d.tipo === 'deny') e.textContent = d.testo;
      else e.innerHTML = `<span class="t-domanda">?</span> Allow <span class="t-forte"></span>${d.perche ? ' <span class="chiamata__perche"></span>' : ''} ? [y]es / [n]o`;
      if (d.tipo === 'ask') { e.querySelector('.t-forte').textContent = nome; if (d.perche) e.querySelector('.chiamata__perche').textContent = `(${d.perche})`; }
    };
    // La tabella non cambia altezza fra una modalità e l'altra: ogni riga tiene il posto della sua risposta più lunga fra tutte
    // le modalità, con e senza il contenuto dal web (le risposte con il motivo vanno a capo su più righe, e a 320 px la
    // differenza era di 124 px). Si misura provando ogni risposta al suo posto; si rifà quando cambia la larghezza o arrivano i caratteri.
    const riserva = () => {
      const salva = { modo, esterno };
      for (const c of chiamate) {
        const e = c.querySelector('[data-esito]');
        c.style.setProperty('--riserva', '0px');
        let alto = 0;
        for (const m of ['ask', 'auto-edit', 'yolo', 'plan']) for (const w of [false, true]) { modo = m; esterno = w; scrivi(c); alto = Math.max(alto, e.getBoundingClientRect().height); }
        modo = salva.modo; esterno = salva.esterno; scrivi(c);
        c.style.setProperty('--riserva', `${Math.ceil(alto)}px`);
      }
    };
    let larghezza = 0;
    const osserva = new ResizeObserver(() => { const w = perm.getBoundingClientRect().width; if (w !== larghezza) { larghezza = w; requestAnimationFrame(riserva); } }); // nel fotogramma dopo: cambiare l'altezza dentro la notifica fa dire a Safari «ResizeObserver loop completed with undelivered notifications»
    const rifai = async () => {
      const n = ++giro;
      // le righe si riscrivono una alla volta al loro posto, senza svuotare la tabella: niente sotto si sposta
      for (const c of chiamate) { if (n !== giro) return; await dormi(T.riga); delete c.dataset.segnata; void c.offsetWidth; scrivi(c); c.dataset.segnata = 'true'; }
    };
    const scegli = (b) => {
      modo = b.dataset.imposta;
      modi.forEach((x) => { const si = x === b; x.setAttribute('aria-checked', String(si)); x.tabIndex = si ? 0 : -1; });
      testoModi.forEach((t) => { t.dataset.scelto = String(t.dataset.per === modo); });
      rifai();
    };
    modi.forEach((b) => b.addEventListener('click', () => scegli(b)));
    frecce(modi, scegli);
    web.addEventListener('click', () => { esterno = !esterno; web.setAttribute('aria-pressed', String(esterno)); rifai(); });
    chiamate.forEach(scrivi); testoModi.forEach((t) => { t.dataset.scelto = String(t.dataset.per === modo); });
    osserva.observe(perm); (document.fonts ? document.fonts.ready : Promise.resolve()).then(riserva);
    inVista(perm, rifai);
  }

  // ---- 4. dati: il testo della richiesta si cifra, le definizioni degli strumenti passano come sono ----
  const viaggio = document.querySelector('[data-viaggio]');
  if (viaggio) {
    const dove = viaggio.querySelector('[data-cifra]');
    const chiaro = dove.textContent;
    const segni = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let giro = 0;
    const cifra = async () => {
      const n = ++giro; dove.textContent = chiaro;
      viaggio.dataset.fase = ''; void viaggio.offsetWidth; viaggio.dataset.fase = 'via';
      await dormi(T.riga * 3);
      const passo = Math.max(1, Math.round(T.viaggio / chiaro.length));
      const lettere = [...chiaro];
      for (let i = 0; i < lettere.length; i++) {
        if (n !== giro) return;
        lettere[i] = segni[(i * 37 + chiaro.charCodeAt(i)) % segni.length];
        dove.textContent = lettere.join('');
        await dormi(passo);
      }
    };
    viaggio.querySelector('[data-ripeti-viaggio]').addEventListener('click', cifra);
    inVista(viaggio, cifra);
  }

  // ---- 5. integrazioni: la voce di Lumo entra nel file di Zed come un diff ----
  const zed = document.querySelector('[data-zed]');
  if (zed) {
    zed.querySelectorAll('.zed__riga--nuova').forEach((r, i) => r.style.setProperty('--n', i));
    zed.dataset.visto = 'false';
    inVista(zed, () => { zed.dataset.visto = 'true'; });
  }

  // ---- 6. modelli e quota: ogni giro dell'agente scala un messaggio dal conto del modello scelto ----
  const quota = document.querySelector('[data-quota]');
  if (quota) {
    const modelli = [...quota.querySelectorAll('[data-modello]')];
    const giri = [...quota.querySelectorAll('[data-giro]')];
    const conti = { max: quota.querySelector('[data-conto-max]'), lite: quota.querySelector('[data-conto-lite]') };
    const iniziali = { max: 820, lite: 748 };
    const nome = quota.querySelector('[data-quota-modello]');
    let conto = 'max'; let giro = 0;
    const segna = () => { for (const k of Object.keys(conti)) conti[k].dataset.attivo = String(k === conto); };
    const gira = async () => {
      const n = ++giro;
      for (const k of Object.keys(conti)) conti[k].querySelector('[data-n]').textContent = iniziali[k];
      giri.forEach((g) => { g.dataset.stampata = 'false'; });
      for (const g of giri) {
        await dormi(T.pensiero * 0.8); if (n !== giro) return;
        g.dataset.stampata = 'true';
        const c = conti[conto]; const v = c.querySelector('[data-n]');
        v.textContent = Number(v.textContent) - 1;
        c.dataset.scende = 'false'; void c.offsetWidth; c.dataset.scende = 'true';
      }
    };
    const scegli = (b) => {
      conto = b.dataset.conto; nome.textContent = b.dataset.modello;
      modelli.forEach((x) => { const si = x === b; x.setAttribute('aria-checked', String(si)); x.tabIndex = si ? 0 : -1; });
      segna(); gira();
    };
    modelli.forEach((b) => b.addEventListener('click', () => scegli(b)));
    frecce(modelli, scegli);
    quota.querySelector('[data-ripeti-quota]').addEventListener('click', gira);
    segna();
    inVista(quota, gira);
  }

  // ---- 7. benchmark: la media si disegna con le celle della barra del contesto (▰▱ di screen.ts) ----
  const banco = document.querySelector('[data-banco]');
  if (banco) {
    const celle = [...banco.querySelectorAll('[data-barra]')];
    const CELLE = 10;
    celle.forEach((c) => { const b = document.createElement('span'); b.className = 'barra-cella'; b.setAttribute('aria-hidden', 'true'); b.innerHTML = `<span class="barra-cella__piena"></span><span class="barra-cella__vuota">${'▱'.repeat(CELLE)}</span>`; c.prepend(b); });
    const riempi = async () => {
      for (const c of celle) {
        const piene = Math.floor(Number(c.dataset.barra) * CELLE + 1e-9);
        const p = c.querySelector('.barra-cella__piena'); const v = c.querySelector('.barra-cella__vuota');
        for (let i = 1; i <= piene; i++) { p.textContent = '▰'.repeat(i); v.textContent = '▱'.repeat(CELLE - i); await dormi(T.battuta); }
        await dormi(T.riga);
      }
    };
    // la tabella può essere più larga del suo riquadro scorrevole (telefoni): si osserva il riquadro
    inVista(banco.closest('.banco__tabella') || banco, riempi);
  }
})();
