export const APERTURA = 10 * 60;
export const CHIUSURA = 24 * 60;

/** Minuti da mezzanotte: "18:30" -> 1110 */
export function minuti(ora) {
    const [h, m] = ora.split(':');
    return Number(h) * 60 + Number(m);
}

export function oraTesto(min) {
    return `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
}

/** Data e ora di Roma -> istante ISO in UTC */
export function inUtc(data, ora) {
    return new Date(`${data}T${ora}:00+01:00`).toISOString();
}

/** Istante ISO in UTC -> { data, ora } di Roma */
export function aRoma(iso) {
    const d = new Date(new Date(iso).getTime() + 60 * 60 * 1000);
    return { data: d.toISOString().slice(0, 10), ora: d.toISOString().slice(11, 16) };
}
