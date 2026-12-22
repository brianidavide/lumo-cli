async () => {
  // stima: ogni segnaposto diventa un testo della lunghezza chiesta (parole «xxxxx»), solo per misurare; la pagina consegnata ha i segnaposto
  if (window.STIMA) for (const s of document.querySelectorAll('.segnaposto')) {
    const d = s.textContent; let n = 3;
    const m = /(\d+)(?:-(\d+))?\s*w/.exec(d); if (m) n = Math.round((+m[1] + +(m[2] || m[1])) / 2);
    if (/1 line/.test(d)) n = 9; if (/sentence/.test(d)) n = 16; if (/^\[\[TESTO: (unofficial|\{posto\} of \{totale\})\]\]$/.test(d)) n = 2;
    s.textContent = Array.from({length: n}, (_, i) => ['words', 'text', 'agent', 'grade', 'lumo'][i % 5]).join(' ');
    s.className = '';
  }
  scrollTo(0, 0); await new Promise(r => setTimeout(r, 6500));
  const H = innerHeight;
  const q = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.top + scrollY), Math.round(r.bottom + scrollY)]; };
  const sez = [...document.querySelectorAll('main > section, footer')].map(s => [s.querySelector('h1,h2')?.id || 'piede', Math.round(s.getBoundingClientRect().height)]);
  // paragrafi di prosa di fila: <p> con 12 parole o più, consecutivi fra fratelli visibili, senza altro in mezzo (definizione della revisione)
  const parole = t => t.trim().split(/\s+/).filter(Boolean).length;
  let max = 0, dove = '';
  for (const c of document.querySelectorAll('main *, footer *')) {
    let corsa = 0;
    for (const f of c.children) {
      const st = getComputedStyle(f); if (st.display === 'none' || f.classList.contains('solo-lettori')) continue;
      if (f.tagName === 'P' && parole(f.innerText) >= 12) { corsa++; if (corsa > max) { max = corsa; dove = (f.closest('section')?.querySelector('h2')?.id || 'piede'); } }
      else corsa = 0;
    }
  }
  const tasti = q('.sessione .tasti');
  return { larghezza: innerWidth, altezza: document.documentElement.scrollHeight, schermi: +(document.documentElement.scrollHeight / H).toFixed(2), sw: document.documentElement.scrollWidth,
    striscia: q('.stato-progetto'), comando: q('#cmd-npm'), sessione: q('.sessione .schermo'), tasti, file: q('.sessione .file'), piega: H,
    paragrafiDiFila: { max, dove }, sez, segnaposto: document.querySelectorAll('.segnaposto').length };
}
