/** Movimenti: { articolo, tipo: 'carico' | 'vendita' | 'reso', quantita, danneggiato? } */
export function giacenze(movimenti) {
    const g = {};
    for (const m of movimenti) {
        g[m.articolo] ??= 0;
        if (m.tipo === 'carico') g[m.articolo] += m.quantita;
        if (m.tipo === 'vendita') g[m.articolo] -= m.quantita;
    }
    return g;
}

/** Articoli sotto la scorta minima, dal più scoperto. */
export function daRiordinare(movimenti, minime) {
    const g = giacenze(movimenti);
    return Object.keys(minime)
        .filter((a) => (g[a] ?? 0) < minime[a])
        .sort((a, b) => (g[a] ?? 0) - minime[a] - ((g[b] ?? 0) - minime[b]))
        .map((a) => ({ articolo: a, mancano: minime[a] - (g[a] ?? 0) }));
}
