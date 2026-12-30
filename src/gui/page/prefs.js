// Before the first paint, so that no theme flashes into another. A plain script, not a module: it runs at once.
(() => {
    const p = window.lumoVista ?? {}; // view.js: what lumo-cli remembers
    const r = document.documentElement;
    if (p.tema === 'chiaro' || p.tema === 'scuro') r.dataset.tema = p.tema;
    if (p.moto === 'no') r.dataset.moto = 'no';
    if (p.colori === 'miei') {
        r.dataset.colori = 'miei';
        if (p.testo) r.style.setProperty('--persona-testo', p.testo);
        if (p.fondo) r.style.setProperty('--persona-fondo', p.fondo);
    }
})();
