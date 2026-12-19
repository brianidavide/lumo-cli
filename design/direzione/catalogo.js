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
    b.addEventListener('click', async () => {
      const s = window.lumoSessione; if (!s) return;
      const a = b.dataset.azione;
      if (a === 'arrivo') s.arrivo();
      else if (a === 'modo') s.modo();
      else if (a === 'interrompi') { s.arrivo(); setTimeout(() => s.modo(), 1500); }
      else { if (!s.attende()) { s.arrivo(); await attendi(s.attende); } s.rispondi(a); }
    });
  }
})();
