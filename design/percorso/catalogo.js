// Il catalogo: tabelle generate dai token (catalogo-dati.js) e comandi per rivedere i movimenti della sessione.
(() => {
  const T = window.TOKEN || [];
  const fonte = (t) => t.nota || t.fonteControllo;
  for (const box of document.querySelectorAll('[data-campioni]')) {
    for (const t of T.filter((x) => x.gruppo === box.dataset.campioni && /^#/.test(x.valore))) {
      const d = document.createElement('div'); d.className = 'campione';
      d.innerHTML = `<div class="campione__colore" style="background:var(${t.nome})"></div><div class="campione__testo"><div class="campione__nome">${t.nome} ${t.valore}</div><p class="campione__fonte"></p></div>`;
      d.querySelector('.campione__fonte').textContent = fonte(t) + (t.stile ? ` · stile di default: ${t.stile}` : '');
      box.append(d);
    }
  }
  const spazi = document.querySelector('[data-spazi]');
  for (const t of T.filter((x) => /^--spazio-/.test(x.nome))) {
    const r = document.createElement('div'); r.className = 'spazio';
    r.innerHTML = `<span>${t.nome} ${t.valore}</span><span class="spazio__barra" style="width:var(${t.nome})"></span>`;
    spazi.append(r);
  }
  const corpo = document.querySelector('[data-token] tbody');
  for (const t of T) {
    const tr = document.createElement('tr');
    const c = /^#/.test(t.valore) ? `<span class="tabella__campione" style="background:var(${t.nome})"></span>` : '';
    tr.innerHTML = `<td><code></code></td><td>${c}<code></code></td><td></td><td></td>`;
    const [a, b, f, k] = tr.children;
    a.firstChild.textContent = t.nome; b.lastChild.textContent = t.valore; f.textContent = t.nota || '—';
    k.textContent = [t.controllo, t.fonteControllo, t.stile && `stile di default: ${t.stile}`].filter(Boolean).join(' · ');
    corpo.append(tr);
  }
  document.getElementById('ridotto').addEventListener('change', (e) => document.documentElement.classList.toggle('ridotto-forzato', e.target.checked));
  const attendi = (cond) => new Promise((r) => { const t = setInterval(() => { if (cond()) { clearInterval(t); r(); } }, 50); });
  for (const b of document.querySelectorAll('[data-azione]')) {
    const b0 = b;
    b.addEventListener('click', async () => {
      const a = b.dataset.azione;
      if (a === 'titoli') { // rivedere l'entrata dei titoli di tratto: escono e rientrano come alla prima vista
        const t = document.querySelectorAll('#tratti [data-tratto]');
        t.forEach((x) => { x.dataset.visto = 'false'; });
        setTimeout(() => t.forEach((x) => { x.dataset.visto = 'true'; }), 120);
        return;
      }
      if (a === 'barre') { window.lumoClassifica?.arrivo(); return; } // incarico 20: la classifica del benchmark
      if (a === 'giudice') { const b = document.querySelector('#tratti [data-giudice-scelto="' + b0.dataset.giudice + '"]'); b?.click(); b?.scrollIntoView({block: 'center'}); return; }
      const s = window.lumoSessione; if (!s) return;
      if (a === 'arrivo') s.arrivo();
      else if (a === 'modo') s.modo();
      else if (a === 'interrompi') { s.arrivo(); setTimeout(() => s.modo(), 1500); }
      else { if (!s.attende()) { s.arrivo(); await attendi(s.attende); } s.rispondi(a); }
    });
  }

  // ---- dispositivi: l'elenco intero di dispositivi.mjs, una cornice viva alla volta ----
  const P = window.PROVE;
  const esito = (r) => !r ? ['non eseguito', 'esito--na'] : r.stato === 'ok' ? [r.testo || 'pulito', 'esito--ok'] : r.stato === 'difetti' ? [r.testo, 'esito--no'] : r.stato === 'note' ? [r.testo, 'esito--na'] : [r.testo || r.stato, 'esito--na'];
  if (P) {
    const elenco = document.querySelector('[data-dispositivi-elenco]');
    const cornice = document.querySelector('[data-dispositivi-cornice]');
    const didascalia = document.querySelector('[data-dispositivi-didascalia]');
    const quadro = cornice.querySelector('iframe');
    const mostra = (d, b) => {
      elenco.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const spazio = Math.max(240, document.querySelector('[data-dispositivi-vista]').clientWidth);
      const k = Math.min(1, spazio / d.w, (innerHeight * 0.85) / d.h);
      cornice.style.setProperty('--l', d.w); cornice.style.setProperty('--a', d.h); cornice.style.setProperty('--scala', k.toFixed(3));
      quadro.src = 'index.html';
      didascalia.textContent = `${d.nome} ${d.w}×${d.h}${d.piega ? ` · piega ${d.piega}` : ''} · ${d.nota} · scala ${Math.round(k * 100)}%`;
    };
    P.dispositivi.forEach((d, i) => {
      const li = document.createElement('li'); const b = document.createElement('button');
      b.type = 'button'; b.className = 'dispositivi__voce'; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="dispositivi__nome"></span><span class="dispositivi__misura"></span><span class="dispositivi__nota"></span>';
      b.children[0].textContent = d.nome; b.children[1].textContent = `${d.w}×${d.h}`;
      b.children[2].textContent = d.nota + ' · ' + ['chromium', 'firefox', 'webkit'].map((m) => `${m[0].toUpperCase()}: ${esito(P.matrice?.[d.nome]?.[m])[0]}`).join(' · ');
      b.addEventListener('click', () => mostra(d, b));
      li.append(b); elenco.append(li);
      if (i === 0) mostra(d, b);
    });
    const corpo = document.querySelector('[data-matrice] tbody');
    for (const d of P.dispositivi) {
      const tr = document.createElement('tr'); tr.innerHTML = '<td></td><td></td><td></td><td></td><td></td>';
      tr.children[0].textContent = d.nome + (/stima/.test(d.nota) ? ' (stima)' : ''); tr.children[1].textContent = `${d.w}×${d.h}`;
      ['chromium', 'firefox', 'webkit'].forEach((m, i) => { const [t, c] = esito(P.matrice?.[d.nome]?.[m]); tr.children[2 + i].textContent = t; tr.children[2 + i].className = c; });
      corpo.append(tr);
    }
    const rie = document.querySelector('[data-riepilogo] tbody');
    for (const r of P.riepilogo || []) {
      const tr = document.createElement('tr'); tr.innerHTML = '<td></td><td></td><td></td><td><code></code></td>';
      tr.children[0].textContent = r.prova; tr.children[1].textContent = r.motore; tr.children[2].textContent = r.esito; tr.children[2].className = r.ok === true ? 'esito--ok' : r.ok === false ? 'esito--no' : 'esito--na'; tr.children[3].firstChild.textContent = r.dove;
      rie.append(tr);
    }
  }
})();
