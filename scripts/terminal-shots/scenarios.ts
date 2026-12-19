/**
 * Scenarios for the terminal screenshots: what the fake Lumo says (SSE rounds, with the pacing of a
 * real stream) and what the "person" types (steps for the pseudo-terminal pilot, drive.py).
 *
 * Step kinds:
 *   { wait: "regex", timeout?: seconds }  wait until the (ANSI-stripped) output since the last step matches
 *   { type: "text" }                      type the text slowly, then Enter
 *   { send: "raw" }                       send the bytes as they are
 *   { sleep: ms }
 *   { exit: seconds }                     wait for the program to end
 *   { snap: "moment" }                    mark this instant: it becomes <scenario>-<cols>-<moment>.png
 */

export interface Piece {
    sse: unknown;
    wait?: number;
}
export type Round = Piece[];
export type Step = { wait: string; timeout?: number } | { type: string } | { send: string } | { exit: number } | { sleep: number } | { snap: string };

export interface Scenario {
    title: string;
    /** CLI arguments after the program name (the folder is passed in). */
    args: (cwd: string) => string[];
    /** Files in the project folder the scenario works on. */
    files: Record<string, string>;
    /** Files in the CLI's own config folder (XDG_CONFIG_HOME/lumo-cli), written before it starts. */
    config?: Record<string, () => string>;
    /** Environment for this scenario, over make-shots' own (e.g. switching the update check on). */
    env?: Record<string, string>;
    rounds: (cwd: string) => Round[];
    steps: (cwd: string) => Step[];
}

// ---- stream building blocks -------------------------------------------------------------------

const delta = (d: Record<string, unknown>, extra: Record<string, unknown> = {}): Piece['sse'] => ({ choices: [{ delta: d, ...extra }] });

/** Text in small pieces, like tokens: `size` characters every `ms` milliseconds. */
function pieces(text: string, target: 'reasoning' | 'message', size: number, ms: number): Piece[] {
    const out: Piece[] = [];
    for (let i = 0; i < text.length; i += size) {
        out.push({ sse: delta({ content: text.slice(i, i + size), target }), wait: ms });
    }
    return out;
}
const think = (text: string, size = 7, ms = 16): Piece[] => pieces(text, 'reasoning', size, ms);
const say = (text: string, size = 6, ms = 14): Piece[] => pieces(text, 'message', size, ms);

function call(index: number, id: string, name: string, args: Record<string, unknown>): Piece[] {
    return [{ sse: delta({ tool_calls: [{ index, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] }), wait: 120 }];
}

const usage = (prompt: number, completion: number): Piece => ({
    sse: { usage: { prompt_tokens: prompt, completion_tokens: completion, total_tokens: prompt + completion, remaining_limits: { lite: 94, max: 37 } } },
    wait: 20,
});

/** A round that ends with tool calls. */
const toolRound = (head: Piece[], calls: Piece[], used: [number, number]): Round => [
    { sse: { model: 'lumo-lite', choices: [] } },
    ...head,
    ...calls,
    { sse: delta({}, { finish_reason: 'tool_calls' }) },
    usage(...used),
];
/** A round that ends with the answer. */
const answerRound = (head: Piece[], text: Piece[], used: [number, number]): Round => [
    { sse: { model: 'lumo-lite', choices: [] } },
    ...head,
    ...text,
    { sse: delta({}, { finish_reason: 'stop' }) },
    usage(...used),
];

const FIRST_ROUND_DELAY: Piece = { sse: { model: 'lumo-lite', choices: [] }, wait: 700 };

// ---- project files ----------------------------------------------------------------------------

const CONFIG_TS = `export const config = {
    host: 'www.example.test',
    retries: 3,
    timeoutMs: 10_000,
    // seconds to wait between two retries
    backoff: 2,
};
`;

const REVISORE_MD = `---
name: revisore
description: Rivede i file di configurazione e riferisce i problemi in modo breve.
model: inherit
---
Sei un revisore attento: leggi i file, controlla i valori, esegui i controlli che servono e riferisci in modo breve.
`;

// ---- a. long thinking, then a rich answer -----------------------------------------------------

const A_THINKING = `The user asks me to review the site configuration and say what must be fixed before the release. I have no file access in this step, so I should answer from what the conversation already shows and be clear about which parts are assumptions.

Possible areas: HTTP security headers (\`Strict-Transport-Security\`, \`Content-Security-Policy\`, \`X-Content-Type-Options\`), cache rules on static assets, redirect chains from http:// to https://, and the CORS policy of the API. A short table of host, status and main finding would make the answer easy to scan.

Let me keep the answer short: a heading, a checklist in priority order, one command the user can run to verify the headers, and a table with the hosts. Italian, plain wording, and no jargon without a line of explanation.

One more thing: the HSTS header should carry \`max-age=31536000\`, and a user will want to copy the command, so it goes in a code block.`;

const A_ANSWER = `## Da sistemare prima del rilascio

Ho riletto la configurazione e ho trovato **quattro punti** da chiudere, in ordine di priorità:

- **Intestazioni di sicurezza**: manca \`Strict-Transport-Security\` sull'host principale e \`Content-Security-Policy\` è troppo permissiva (\`default-src *\`), quindi di fatto non protegge da script caricati da altri siti.
- **Reindirizzamenti**: da \`http://\` si passa da due salti prima di arrivare a \`https://\`; ne basta uno, con codice \`301\`.
- **Cache degli asset**: i file in \`/static\` hanno \`Cache-Control: no-cache\`, quindi il browser li scarica di nuovo a ogni visita.
- **CORS**: l'API risponde \`Access-Control-Allow-Origin: *\` anche alle richieste con credenziali; va ristretto ai domini noti, per esempio https://www.example.test/percorso/molto/lungo/che/non/ha/spazi/per/andare/a/capo/nel/terminale.

1. Applica per prima la correzione delle intestazioni, perché è la più semplice e la più visibile.
2. Poi sistema insieme reindirizzamenti e cache.
3. Per ultimo restringi il CORS e riprova da fuori, senza la VPN.

Per controllare le intestazioni dopo la modifica puoi usare questo comando:

\`\`\`sh
curl -sI https://www.example.test/ | grep -i -E "strict-transport|content-security|cache-control"
\`\`\`

Ecco lo stato per host, con quello che ho visto:

| Host | Stato | Problema principale |
|---|---|---|
| \`www.example.test\` | 200 | Manca HSTS; CSP con \`default-src *\` |
| \`api.example.test\` | 200 | CORS aperto a ogni origine, anche con credenziali |
| \`static.example.test\` | 200 | \`Cache-Control: no-cache\` su tutti i file |
| \`old.example.test\` | 301 | Doppio reindirizzamento verso \`https://www.example.test/\` |

Se vuoi, preparo le modifiche una alla volta e te le mostro prima di applicarle.
`;

const a: Scenario = {
    title: 'Thinking lungo, poi risposta con titolo, elenco, grassetto, codice, tabella e blocco di codice',
    args: (cwd) => ['--mode', 'ask', '--thinking', '--no-title', '--no-save', '--no-web', '--no-images', '--no-browser', '--cwd', cwd],
    files: { 'src/config.ts': CONFIG_TS },
    rounds: () => [
        [FIRST_ROUND_DELAY, ...think(A_THINKING, 7, 18), ...say(A_ANSWER, 6, 14), { sse: delta({}, { finish_reason: 'stop' }) }, usage(5200, 640)],
    ],
    steps: () => [
        { wait: 'lumo-cli' },
        { sleep: 500 },
        { type: 'Controlla la configurazione del sito e dimmi cosa va sistemato prima del rilascio.' },
        { wait: '✻ thinking' },
        { sleep: 1600 },
        { snap: 'thinking' },
        { wait: 'Da\\s+sistemare' },
        { sleep: 900 },
        { snap: 'risposta' },
        { wait: 'applicarle\\.' },
        { sleep: 700 },
        { snap: 'fine' },
        { type: '/exit' },
        { exit: 8 },
    ],
};

// ---- b. ask mode: long command, a refused command, a file edit with a diff -------------------

const b: Scenario = {
    title: 'Modalità ask: comando lungo rischioso (y), comando lungo non rischioso (n), modifica di un file con diff (y)',
    args: (cwd) => ['--mode', 'ask', '--thinking', '--no-title', '--no-save', '--no-web', '--no-images', '--no-browser', '--cwd', cwd],
    files: { 'src/config.ts': CONFIG_TS },
    rounds: (cwd) => {
        const risky =
            `cd "${cwd}" && for h in cms.example.test qr.example.test sync.example.test feed.example.test; do echo "=== $h CORS/methods ==="; ` +
            `curl -sk -o /dev/null -D- -X POST --resolve "$h:9:127.0.0.1" --max-time 3 -H "Origin: https://evil.example" "https://$h:9/" | head -20; ` +
            `echo "--- GET with Origin:"; curl -sk -o /dev/null -D- --resolve "$h:9:127.0.0.1" --max-time 3 -H "Origin: https://evil.example" "https://$h:9/" | grep -i -E "access-control|HTTP/"; done`;
        const plain =
            `cd "${cwd}" && for f in src/*.ts; do echo "--- $f"; wc -l "$f"; grep -n -i -E "timeout|retries|backoff" "$f" | head -5; done && ` +
            `find . -name "*.ts" -not -path "./node_modules/*" -print0 | xargs -0 ls -la | sort -k5 -n -r | head -20 && echo "controllo finito senza errori"`;
        return [
            toolRound(
                [
                    FIRST_ROUND_DELAY,
                    ...think('The user wants CORS and HTTP methods checked on the project hosts, then the timeout raised in src/config.ts. Start with a light header-only check on each host, then the edit.\n\nA cross-origin request with an `Origin` header shows whether the server echoes it back.', 7, 14),
                    ...say('Parto da una verifica leggera su tutti gli host, solo intestazioni di risposta.', 5, 12),
                ],
                call(0, 'c1', 'run_shell_command', { command: risky }),
                [5400, 210]
            ),
            toolRound(
                [...think('The hosts did not answer, which is what I expected from a closed port. A second look at the sources would tell me where the timeout lives before I edit it.', 7, 12), ...say('Controllo anche i file sorgente per vedere dove sono impostati timeout e tentativi.', 5, 12)],
                call(0, 'c2', 'run_shell_command', { command: plain }),
                [5800, 190]
            ),
            toolRound(
                [...think('The user declined the second command, so I go straight to the edit. The timeout is `timeoutMs: 10_000`; raise it to 30 seconds and say why in a comment.', 7, 12), ...say('Va bene, salto il secondo controllo e passo alla modifica del timeout.', 5, 12)],
                call(0, 'c3', 'edit', {
                    file_path: 'src/config.ts',
                    old_string: '    timeoutMs: 10_000,\n',
                    new_string: '    // raised from 10 s: the slow hosts answer in about 20 s\n    timeoutMs: 30_000,\n',
                }),
                [6000, 150]
            ),
            answerRound([], say('Ho alzato `timeoutMs` a **30 secondi** in `src/config.ts`. Gli host non hanno risposto al controllo CORS (porta chiusa in questa prova), quindi quella parte resta da rifare con la rete vera.\n', 6, 12), [6300, 90]),
        ];
    },
    steps: () => [
        { wait: 'lumo-cli' },
        { sleep: 500 },
        { type: 'Controlla CORS e metodi HTTP sugli host del progetto e poi alza il timeout in src/config.ts a 30 secondi.' },
        { wait: '\\[y/N\\]', timeout: 40 },
        { sleep: 500 },
        { snap: 'conferma-1-rischioso' },
        { type: 'y' },
        { wait: 'Allow[\\s\\S]{0,400}?\\[s\\]ave', timeout: 40 },
        { sleep: 500 },
        { snap: 'conferma-2-lungo' },
        { type: 'n' },
        { wait: 'timeoutMs: 30_000', timeout: 40 },
        { wait: 'Allow[\\s\\S]{0,400}?\\[s\\]ave', timeout: 40 },
        { sleep: 500 },
        { snap: 'conferma-3-diff' },
        { type: 'y' },
        { wait: 'resta da\\s+rifare', timeout: 40 },
        { sleep: 900 },
        { snap: 'fine' },
        { type: '/exit' },
        { exit: 8 },
    ],
};

// ---- c. yolo: risky command goes ahead, long tool output --------------------------------------

const c: Scenario = {
    title: 'Modalità yolo: comando rischioso senza domanda (avviso «yolo: not asked»), output lungo, poi testo',
    args: (cwd) => ['--yolo', '--thinking', '--no-title', '--no-save', '--no-web', '--no-images', '--no-browser', '--cwd', cwd],
    files: { 'src/config.ts': CONFIG_TS },
    rounds: (cwd) => {
        const cmd =
            `cd "${cwd}" && for i in $(seq 1 60); do printf '| %s | \`host-%s.example.test\` | Origine 203.0.113.%s | Traefik **Basic Auth** | Ambienti demo |\\n' "$i" "$i" "$i"; done; ` +
            `curl -s -m 2 -X POST http://127.0.0.1:9/health -d '{"ping":1}' || echo "| 61 | endpoint locale | non risponde (porta 9 chiusa) | – | – |"`;
        return [
            toolRound(
                [
                    FIRST_ROUND_DELAY,
                    ...think('The user wants the local health endpoint tried and the list of hosts as a table. I read the config first to learn the host, then run one command that prints the hosts and posts a ping to the local endpoint.\n\nThe endpoint is on 127.0.0.1, so nothing leaves the machine; the output may be long, so I only summarise it.', 7, 14),
                    ...say('Leggo la configurazione, poi provo l\'endpoint locale e preparo l\'elenco degli host.', 5, 12),
                ],
                [...call(0, 'c1', 'read_file', { file_path: 'src/config.ts' }), ...call(1, 'c2', 'run_shell_command', { command: cmd }), ...call(2, 'c3', 'search_sessions', { query: 'timeout', all_folders: false })],
                [4800, 260]
            ),
            answerRound(
                think('The ping failed, as expected: port 9 is closed. The table has 60 rows; the answer should say so and show a few of them.', 7, 12),
                say(
                    'L\'endpoint locale **non risponde** (porta 9 chiusa, come previsto per questa prova). L\'elenco ha 60 host; ecco i primi:\n\n| # | Host | Origine |\n|---|---|---|\n| 1 | `host-1.example.test` | 203.0.113.1 |\n| 2 | `host-2.example.test` | 203.0.113.2 |\n| 3 | `host-3.example.test` | 203.0.113.3 |\n\nVuoi il resto in un file?\n',
                    6,
                    12
                ),
                [6900, 180]
            ),
        ];
    },
    steps: () => [
        { wait: 'lumo-cli' },
        { sleep: 500 },
        { type: "Prova l'endpoint di controllo locale e dammi la tabella degli host del progetto." },
        { wait: 'yolo: not asked', timeout: 40 },
        { sleep: 700 },
        { snap: 'strumento' },
        { wait: 'resto\\s+in\\s+un\\s+file', timeout: 40 },
        { sleep: 900 },
        { snap: 'fine' },
        { type: '/exit' },
        { exit: 8 },
    ],
};

// ---- d. a sub-agent with a few tools and an error ---------------------------------------------

const d: Scenario = {
    title: 'Sotto-agente (delegate): letture, un comando da confermare con [etichetta], un errore, relazione finale',
    args: (cwd) => ['--mode', 'ask', '--thinking', '--no-title', '--no-save', '--no-web', '--no-images', '--no-browser', '--cwd', cwd],
    files: { 'src/config.ts': CONFIG_TS, '.lumo/agents/revisore.md': REVISORE_MD },
    rounds: (cwd) => {
        const plain =
            `cd "${cwd}" && for f in src/*.ts; do echo "--- $f"; wc -l "$f"; grep -n -i -E "timeout|retries|backoff" "$f" | head -5; done && ` +
            `find . -name "*.ts" -not -path "./node_modules/*" -print0 | xargs -0 ls -la | sort -k5 -n -r | head -20 && echo "controllo finito senza errori"`;
        return [
            // main agent: hand the job over
            toolRound(
                [
                    FIRST_ROUND_DELAY,
                    ...think('A review of the configuration files is a self-contained job: hand it to the reviewer sub-agent with everything it needs, and report what it finds.', 7, 14),
                    ...say('Affido la revisione a un sotto-agente, così il lavoro resta separato dalla nostra conversazione.', 5, 12),
                ],
                call(0, 'd1', 'delegate', {
                    description: 'Revisione configurazione',
                    prompt: 'Leggi src/config.ts, cerca nel progetto i valori di timeout e di tentativi, esegui un controllo di coerenza sui file sorgente e riferisci cosa non va, in modo breve.',
                    subagent_type: 'revisore',
                }),
                [3900, 160]
            ),
            // sub-agent step 1: two reads at once
            toolRound(
                think('Read the config and search the project for timeout values in the same step.', 7, 12),
                [...call(0, 's1', 'read_file', { file_path: 'src/config.ts' }), ...call(1, 's2', 'grep_search', { pattern: 'timeout|retries|backoff' })],
                [1200, 80]
            ),
            // sub-agent step 2: a long command to confirm
            toolRound(think('The values need a consistency check across the sources: run a short script that counts lines and greps the settings.', 7, 12), call(0, 's3', 'run_shell_command', { command: plain }), [1900, 120]),
            // sub-agent step 3: a file that does not exist
            toolRound(think('One more file is mentioned in the notes; read it too.', 7, 12), call(0, 's4', 'read_file', { file_path: 'src/missing.ts' }), [2300, 60]),
            // sub-agent final report
            answerRound(
                think('The last file is missing. Write the report: values found, the missing file, and one doubt about the timeout.', 7, 12),
                say('**Relazione**\n- `timeoutMs` è 10 secondi e `retries` è 3: con `backoff` 2 il tempo massimo prima di rinunciare è circa 26 secondi.\n- `src/missing.ts` è citato ma non esiste.\n- Non ho trovato altri valori di timeout nei sorgenti.\n', 6, 10),
                [2800, 140]
            ),
            // main agent: the answer
            answerRound(
                [],
                say('Il sotto-agente ha controllato la configurazione. Due cose da sistemare:\n\n1. **File mancante**: `src/missing.ts` è citato ma non esiste.\n2. **Timeout**: con 3 tentativi e 2 secondi di pausa si aspetta fino a circa 26 secondi prima di rinunciare; se è troppo, abbassa `retries`.\n', 6, 12),
                [4400, 130]
            ),
        ];
    },
    steps: () => [
        { wait: 'lumo-cli' },
        { sleep: 500 },
        { type: 'Fai controllare a un sotto-agente i file di configurazione e dimmi cosa non va.' },
        { wait: 'Allow[\\s\\S]{0,400}?\\[s\\]ave', timeout: 40 },
        { sleep: 600 },
        { snap: 'conferma' },
        { type: 'y' },
        { wait: 'Il\\s+sotto-agente\\s+ha\\s+controllato', timeout: 40 },
        { wait: 'rinunciare;\\s+se', timeout: 40 },
        { sleep: 900 },
        { snap: 'fine' },
        { type: '/exit' },
        { exit: 8 },
    ],
};

// ---- f. one-shot -p in a terminal: the other place the question is asked (ttyApprover) ---------

const f: Scenario = {
    title: 'Modo -p con la tastiera (ttyApprover): comando lungo da confermare, poi risposta',
    args: (cwd) => ['-p', 'Conta le righe dei file sorgente e dimmi quale è il più lungo.', '--mode', 'ask', '--no-save', '--no-web', '--no-images', '--no-browser', '--cwd', cwd],
    files: { 'src/config.ts': CONFIG_TS },
    rounds: (cwd) => {
        const plain =
            `cd "${cwd}" && for f in src/*.ts; do echo "--- $f"; wc -l "$f"; grep -n -i -E "timeout|retries|backoff" "$f" | head -5; done && ` +
            `find . -name "*.ts" -not -path "./node_modules/*" -print0 | xargs -0 ls -la | sort -k5 -n -r | head -20 && echo "controllo finito senza errori"`;
        return [
            toolRound([FIRST_ROUND_DELAY, ...say('Conto le righe di ogni file sorgente con un solo comando.', 5, 12)], call(0, 'p1', 'run_shell_command', { command: plain }), [900, 110]),
            answerRound([], say('Il file più lungo è `src/config.ts`, con **7 righe**. Non ci sono altri sorgenti.\n', 6, 12), [1200, 60]),
        ];
    },
    steps: () => [
        { wait: 'Allow[^\\n]*\\[y/N\\]', timeout: 40 },
        { sleep: 500 },
        { snap: 'conferma' },
        { type: 'y' },
        { wait: '7\\s+righe', timeout: 40 },
        { exit: 15 },
        { snap: 'fine' },
    ],
};

// ---- g. the update notice: once at the start, not after every reply ----------------------------

const g: Scenario = {
    title: 'Avviso di aggiornamento: una volta all\'avvio, non dopo ogni risposta (due domande di seguito)',
    args: (cwd) => ['--mode', 'ask', '--no-title', '--no-save', '--no-web', '--no-images', '--no-browser', '--cwd', cwd],
    files: { 'src/config.ts': CONFIG_TS },
    // The last check found a newer version a moment ago; the notice comes from this file, no network is asked.
    config: { 'update-check.json': () => JSON.stringify({ checkedAt: Date.now(), latest: '9.9.9' }) },
    env: { LUMO_CLI_NO_UPDATE_CHECK: '', CI: '' },
    rounds: () => [
        answerRound([FIRST_ROUND_DELAY], say('Tutto bene, grazie. Dimmi pure cosa devo fare.\n', 6, 10), [900, 40]),
        answerRound([FIRST_ROUND_DELAY], say('Certo, ecco la seconda risposta.\n', 6, 10), [1100, 30]),
    ],
    steps: () => [
        { wait: 'lumo-cli' },
        { sleep: 800 },
        { type: 'Ciao, come va?' },
        { wait: 'Dimmi\\s+pure\\s+cosa', timeout: 30 },
        { sleep: 800 },
        { type: 'Ora una seconda domanda.' },
        { wait: 'seconda\\s+risposta', timeout: 30 },
        { sleep: 900 },
        { snap: 'fine' },
        { type: '/exit' },
        { exit: 8 },
    ],
};

// ---- h. Markdown tables drawn ---------------------------------------------------------------------

const H_ANSWER = `Ecco il riepilogo, in tre tabelle.

**1. Stato per host**

| Host | Stato | Problema principale |
|:--|:-:|--:|
| \`www.example.test\` | 200 | Manca **HSTS**; CSP con \`default-src *\` |
| \`api.example.test\` | 200 | CORS aperto a ogni origine |
| \`old.example.test\` | 301 | Doppio reindirizzamento |
| 日本語.example.test | 404 | Pagina non trovata |

**2. Controlli e azioni**

| Controllo | Esito | Dettaglio | Azione consigliata |
|---|---|---|---|
| Intestazioni di sicurezza | **Da sistemare** | Manca \`Strict-Transport-Security\` sull'host principale e \`Content-Security-Policy\` è troppo permissiva | Aggiungere l'intestazione con \`max-age\` di un anno e restringere \`default-src\` |
| Reindirizzamenti | Parziale | Da \`http://\` si passa da due salti prima di arrivare a \`https://\` | Un solo salto con codice \`301\` |
| Cache degli asset | Da sistemare | I file in \`/static\` hanno \`Cache-Control: no-cache\` | Usare \`max-age=31536000, immutable\` per i file con hash |

**3. Matrice per ambiente**

| Controllo | Sviluppo | Collaudo | Produzione | Responsabile | Frequenza | Strumento | Note |
|---|---|---|---|---|---|---|---|
| Intestazioni | Presenti | Parziali | Mancanti | Sicurezza | Settimanale | curl | HSTS assente |
| Cache | Disattivata | Attiva | Attiva | Infrastruttura | Mensile | Lighthouse | Da verificare |

Una riga che sembra una tabella ma non lo è:
| non | è una tabella
poi testo normale, che torna a capo come sempre quando è abbastanza lungo da non stare in una riga sola.

E una tabella in fondo, senza a capo finale:

| Fine | Valore |
|---|---|
| ultima | riga |`;

const h: Scenario = {
    title: 'Tabelle Markdown disegnate: allineamenti, markdown nelle celle, celle che vanno a capo, schede quando non stanno, tabella finale senza a capo',
    args: (cwd) => ['--mode', 'ask', '--no-title', '--no-save', '--no-web', '--no-images', '--no-browser', '--cwd', cwd],
    files: { 'src/config.ts': CONFIG_TS },
    rounds: () => [[FIRST_ROUND_DELAY, ...say(H_ANSWER, 6, 9), { sse: delta({}, { finish_reason: 'stop' }) }, usage(3100, 820)]],
    steps: () => [
        { wait: 'lumo-cli' },
        { sleep: 500 },
        { type: 'Mostrami le tabelle di riepilogo dei controlli.' },
        { wait: 'Matrice\\s+per\\s+ambiente', timeout: 30 },
        { sleep: 500 },
        { snap: 'tabella-in-arrivo' },
        { wait: 'poi\\s+testo\\s+normale', timeout: 30 },
        { sleep: 400 },
        { snap: 'schermata' },
        { wait: 'ultima\\s*│', timeout: 30 },
        { sleep: 600 },
        { snap: 'fine' },
        { type: '/exit' },
        { exit: 8 },
    ],
};

// ---- p. a paste in the middle of a long line (bracketed paste, as Konsole sends it) ------------

const p: Scenario = {
    title: 'Incolla a metà di una riga lunga che va a capo: niente ^[[200~, la riga non si duplica',
    args: (cwd) => ['--mode', 'ask', '--no-title', '--no-save', '--no-web', '--no-images', '--no-browser', '--cwd', cwd],
    files: { 'src/config.ts': CONFIG_TS },
    rounds: () => [[FIRST_ROUND_DELAY, ...say('Ricevuto: il link è https://example.org/lumo-cli/ e va bene.\n', 6, 9), { sse: delta({}, { finish_reason: 'stop' }) }, usage(900, 40)]],
    steps: () => [
        { wait: 'lumo-cli' },
        { sleep: 500 },
        { send: 'Sei in grado di aprire e gestire il browser per andare sul forum, io ti faccio il log-in e tu fai un nuovo post per raccontare che esiste ' },
        { sleep: 300 },
        { send: '\x1b[200~https://example.org/lumo-cli/\x1b[201~' },
        { sleep: 300 },
        { send: ' che ne dici?' },
        { sleep: 400 },
        { snap: 'prima-di-invio' },
        { send: '\r' },
        { wait: 'va\\s+bene', timeout: 30 },
        { sleep: 600 },
        { snap: 'fine' },
        { type: '/exit' },
        { exit: 8 },
    ],
};

export const SCENARIOS: Record<string, Scenario> = { 'a-pensiero': a, 'b-ask': b, 'c-yolo': c, 'd-subagente': d, 'f-print': f, 'g-update': g, 'h-tabelle': h, 'p-incolla': p };
