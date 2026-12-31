// The talk with lumo-cli: trade the code of the address for the key, read the numbered events, send commands.
// The wire is src/gui/protocol.ts.

/** No answer at all for this long (lumo-cli sends an empty line every 15 s): the connection is dead. */
const SILENZIO = 40_000;
export class Rifiutato extends Error {}

export async function apriCodice(codice) {
    const r = await fetch('/api/open', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code: codice }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.key) throw new Rifiutato(j.error || `HTTP ${r.status}`);
    return j.key;
}

/** Send a command; a connection that is down or a refusal come back as `{ ok: false }`. */
export async function comando(chiave, c) {
    try {
        const r = await fetch('/api/do', { method: 'POST', headers: { authorization: `Bearer ${chiave}`, 'content-type': 'application/json' }, body: JSON.stringify(c) });
        const j = await r.json();
        return j && typeof j.ok === 'boolean' ? j : { ok: false, error: `HTTP ${r.status}` };
    } catch {
        return { ok: false, rete: true, error: '' };
    }
}

/**
 * Follow the events for as long as the page lives, taking up again after the last number read.
 * What had already happened when the page connected is a replay: lumo-cli says where it ends. After a reload
 * it ends at `visto`, the last number this tab had shown: what came while it reloaded is news.
 * evento(e, n, quando, raffica) · fineRaffica() · perso(secondi) · ritrovato() · rifiutato()
 */
export async function ascolta({ chiave, visto, evento, fineRaffica, perso, ritrovato, rifiutato, altra, subito }) {
    let ultimo = 0;
    let conversazione = '';
    let persoDa = 0;
    let attesa = 0;
    for (;;) {
        const ferma = new AbortController();
        let muto = setTimeout(() => ferma.abort(), SILENZIO);
        const finoA = !ultimo && visto ? visto : 0;
        let raffica = true;
        const finisci = () => {
            if (!raffica) return;
            raffica = false;
            fineRaffica();
        };
        try {
            const r = await fetch('/api/events', { method: 'POST', headers: { authorization: `Bearer ${chiave}`, 'content-type': 'application/json' }, body: JSON.stringify({ after: ultimo }), signal: ferma.signal });
            if (r.status === 401 || r.status === 403) return rifiutato();
            if (!r.ok || !r.body) throw new Error(`HTTP ${r.status}`);
            // lumo-cli went on in another folder: what this page shows is of the conversation before
            const quale = r.headers.get('x-lumo-conversation');
            if (conversazione && quale !== conversazione) return altra();
            conversazione = quale;
            if (persoDa) ritrovato();
            persoDa = 0;
            attesa = 0;
            const lettore = r.body.getReader();
            const decodifica = new TextDecoder();
            let resto = '';
            for (;;) {
                const { done, value } = await lettore.read();
                if (done) break;
                clearTimeout(muto);
                muto = setTimeout(() => ferma.abort(), SILENZIO);
                resto += decodifica.decode(value, { stream: true });
                const righe = resto.split('\n');
                resto = righe.pop();
                for (const riga of righe) {
                    if (!riga) continue;
                    const { n, t, e, live } = JSON.parse(riga);
                    if (live) {
                        finisci();
                        continue;
                    }
                    ultimo = n;
                    try {
                        evento(e, n, t, raffica);
                    } catch (errore) {
                        console.error(errore); // one event the page cannot draw must not stop the others
                    }
                    if (finoA && raffica && n >= finoA) finisci();
                }
            }
        } catch {
            /* dropped: below */
        }
        clearTimeout(muto);
        finisci();
        persoDa ||= Date.now();
        perso((Date.now() - persoDa) / 1000);
        attesa = Math.min(attesa ? attesa * 2 : 500, 8000);
        // «Try now» and coming back to the tab cut the wait short.
        await new Promise((ok) => {
            const t = setTimeout(ok, attesa);
            subito(() => {
                clearTimeout(t);
                ok();
            });
        });
    }
}
