// Copia di un comando (incarico 11: stati ed errori). Un solo posto per le due forme: [data-copia] copia il testo di un
// elemento, [data-copia-testo] un testo scritto nell'attributo (il file di Zed). I nomi e l'avviso vengono dalla pagina
// (data-copia-fatta e data-copia-fallita del body: così ogni lingua ha i suoi); i tempi dai token.
// Riuscita: la spunta e il nome «Copied», che tornano com'erano dopo --durata-copia.
// Non riuscita (il browser nega il permesso, la pagina non ha il fuoco, il contesto non è sicuro): prima si riprova con il
// comando del browser sul testo selezionato; se anche quello non passa il testo resta selezionato, perché basta Ctrl+C, e
// sotto il comando compare l'avviso, che resta --durata-errore. Senza questo script i comandi restano testo da selezionare
// e i tasti di copia non si vedono (html:not(.js) .copia in componenti.css).
(() => {
  const css = getComputedStyle(document.documentElement);
  const ms = (nome) => parseFloat(css.getPropertyValue(nome)) || 0;
  const testi = document.body.dataset;
  const FATTA = testi.copiaFatta || 'Copied';
  const FALLITA = testi.copiaFallita || 'Copy failed. Select the text and copy it by hand.';
  const voce = document.createElement('p');
  voce.className = 'solo-lettori'; voce.setAttribute('aria-live', 'polite');
  document.body.append(voce);
  const annuncia = (t) => { voce.textContent = ''; setTimeout(() => { voce.textContent = t; }, 50); };

  const seleziona = (el) => {
    const r = document.createRange(); r.selectNodeContents(el);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  };
  async function scrivi(testo, el) {
    try { await navigator.clipboard.writeText(testo); return true; } catch { /* si riprova con il comando del browser */ }
    try { seleziona(el); return document.execCommand('copy') === true; } catch { return false; }
  }

  const stato = new WeakMap(); // per ogni tasto: il tempo che lo riporta com'era, e l'avviso se c'è
  const ripristina = (b, nome, fatto) => {
    const s = stato.get(b); if (!s) return;
    clearTimeout(s.t); s.avviso?.remove();
    delete b.dataset.copiato; delete b.dataset.errore;
    b.setAttribute('aria-label', nome); fatto.textContent = '✓';
    stato.delete(b);
  };

  for (const b of document.querySelectorAll('[data-copia], [data-copia-testo]')) {
    const nome = b.getAttribute('aria-label') || 'Copy';
    const fatto = b.querySelector('.copia__fatto');
    // «Copy» sette volte con lo stesso nome non dice che cosa si copia: il comando è la descrizione del tasto
    const dove = b.dataset.copia ? document.getElementById(b.dataset.copia) : b.closest('.file, .blocco-comandi')?.querySelector('code');
    if (dove) { dove.id ||= `cmd-${[...document.querySelectorAll('[data-copia], [data-copia-testo]')].indexOf(b) + 1}`; b.setAttribute('aria-describedby', dove.id); }
    b.addEventListener('click', async () => {
      ripristina(b, nome, fatto);
      const sorgente = b.dataset.copia ? document.getElementById(b.dataset.copia) : (b.closest('.file, .blocco-comandi')?.querySelector('code') || b);
      const testo = b.dataset.copiaTesto ?? sorgente.textContent;
      const ok = b.dataset.copiaSimula === 'errore' ? false : await scrivi(testo, sorgente); // data-copia-simula: solo per il catalogo, che mostra anche l'errore
      const s = {};
      stato.set(b, s);
      if (ok) {
        b.dataset.copiato = 'true'; b.setAttribute('aria-label', FATTA); annuncia(FATTA);
        s.t = setTimeout(() => ripristina(b, nome, fatto), ms('--durata-copia'));
      } else {
        seleziona(sorgente);
        b.dataset.errore = 'true'; b.setAttribute('aria-label', FALLITA); fatto.textContent = '!'; annuncia(FALLITA);
        const casa = b.closest('.riga-comando, .blocco-comandi, .file') || b.parentElement;
        const avviso = document.createElement('p');
        avviso.className = 'copia__esito'; avviso.textContent = FALLITA;
        casa.after(avviso); s.avviso = avviso;
        s.t = setTimeout(() => ripristina(b, nome, fatto), ms('--durata-errore'));
      }
    });
  }
})();
