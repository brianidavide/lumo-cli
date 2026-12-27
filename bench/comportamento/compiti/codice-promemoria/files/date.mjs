const GIORNO = 24 * 60 * 60 * 1000;

export function cade(p, giorno) {
    const inizio = new Date(p.inizio);
    const g = new Date(giorno);
    if (p.ogni === 'mai') return p.inizio === giorno;
    if (p.ogni === 'settimana') return ((g - inizio) / GIORNO) % 7 === 0;
    if (p.ogni === 'mese') return g.getDate() === inizio.getDate();
    if (p.ogni === 'anno') return g.getDate() === inizio.getDate() && g.getMonth() === inizio.getMonth();
}
