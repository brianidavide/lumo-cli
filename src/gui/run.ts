/** `lumo-cli gui` and `/gui`: starts the servers, opens the window and stays until it is closed. */
import { basename } from 'node:path';

import type { Agent, AgentEvent, ApprovalRequest } from '../agent/agent.js';
import type { AskUser } from '../agent/tools/ask-user.js';
import type { TurnImage } from '../lumo/types.js';
import { givenFolder, lumoFolder, makeLumoFolder, pickFolder, recentFolders, rememberFolder } from './folders.js';
import { readPrefs, saveAlwaysOpen, saveView } from './prefs.js';
import { PreviewServer } from './preview.js';
import type { GuiState } from './protocol.js';
import { GuiServer } from './server.js';
import { GuiSession } from './session.js';
import { openWindow } from './window.js';

/** With the window closed and Lumo idle, how long before lumo-cli ends (a reload closes and opens again). */
const CLOSED_MS = 5_000;
/** How long the first page may take to appear. */
const OPEN_MS = 120_000;

/** The person's side of an agent, answered in the window. */
export interface GuiSide {
    approve: (req: ApprovalRequest) => Promise<boolean>;
    askUser: AskUser;
    confirmContinue: (why: string) => Promise<boolean>;
    confirmTrust: (need: { hooks: number; allow: number; files: string[] }) => Promise<boolean>;
    onChange: (path: string, before: string | null) => void;
    signIn: GuiSession['signIn'];
}

/** One conversation in one folder. */
export interface GuiConversation {
    cwd: string;
    /** Makes the agent (`gui`), or hands over the terminal's (`/gui`). Undefined: the window was closed first. */
    agent(side: GuiSide): Promise<Agent | undefined>;
    contextWindow(): number | undefined;
    runTurn(agent: Agent, text: string, images: TurnImage[], onEvent: (e: AgentEvent) => void, signal: AbortSignal): Promise<void>;
    expand(line: string): Promise<string | undefined>;
    apiKey(): boolean;
    provider?: string;
    remaining(): Promise<GuiState['remaining']>;
    /** After its last reply: what is left to save or say. */
    done?(): Promise<void>;
}

export interface GuiRunOptions extends GuiConversation {
    say(text: string): void;
    /** A new conversation in another folder; without it the folder cannot be changed. */
    another?: (cwd: string) => Promise<GuiConversation>;
    /** Started from the icon: with the window closed nobody can be asked anything. */
    fromIcon?: boolean;
    /** Turns the window on or off as the normal start (setting and icon). */
    saveAlwaysOpen?: (on: boolean) => Promise<void>;
    /** Whether to ask, on the first screen, to add the icon. */
    offerIcon?: () => Promise<boolean>;
    /** Opens the address; a test gives its own. */
    open?: (url: string) => 'window' | 'browser';
    signal?: AbortSignal;
}

async function foldersFor(cwd: string): Promise<GuiState['folders']> {
    const lumo = lumoFolder();
    const recent = (await recentFolders()).filter((p) => p !== lumo && p !== cwd);
    return [...(cwd === lumo ? [] : [{ path: lumo, name: basename(lumo), lumo: true }]), ...recent.map((path) => ({ path, name: basename(path) || path }))];
}

export async function runGui(o: GuiRunOptions): Promise<void> {
    let now: GuiConversation | undefined = o;
    let server: GuiServer | undefined;
    let pages = 0;
    let session!: GuiSession;
    let timer: NodeJS.Timeout | undefined;
    let end!: () => void;
    const ended = new Promise<void>((r) => (end = r));
    const closing = () => {
        clearTimeout(timer);
        if (pages) return;
        // A reload is back before this; work in progress is finished and saved also without a window.
        timer = setTimeout(() => {
            if (!session.busy && !(session.asking && !o.fromIcon)) return end();
            if (o.fromIcon) {
                // Nobody sees a terminal: a question would keep it alive, unseen, for ever.
                if (session.asking) return end();
                return closing();
            }
            if (session.asking) o.say(`The window is closed and Lumo is waiting for your answer. Open it again: ${server!.link()}\n`);
            else o.say('The window is closed: Lumo finishes this reply, then lumo-cli ends. Ctrl+C stops it now.\n');
            void session.idle.then(closing);
        }, CLOSED_MS);
    };
    o.signal?.addEventListener('abort', () => end(), { once: true });
    try {
        let offerIcon = (await o.offerIcon?.()) ?? false;
        while (now) {
            const c: GuiConversation = now;
            now = undefined;
            const preview = new PreviewServer(c.cwd);
            await preview.start();
            await rememberFolder(c.cwd).catch(() => undefined);
            let move!: (path: string) => void;
            const moved = new Promise<string>((r) => (move = r));
            const prefs = { ...(await readPrefs()), offerIcon };
            session = new GuiSession({
                cwd: c.cwd,
                prefs,
                saveAlwaysOpen: o.saveAlwaysOpen ?? saveAlwaysOpen,
                saveView,
                previewUrl: (p) => preview.url(p),
                contextWindow: c.contextWindow,
                runTurn: c.runTurn,
                expand: c.expand,
                apiKey: c.apiKey,
                folders: o.another ? await foldersFor(c.cwd) : [],
                ...(o.another ? { pickFolder: () => pickFolder('Choose the folder where Lumo works'), givenFolder: async (p: string) => (p === lumoFolder() ? makeLumoFolder() : givenFolder(p)), moveTo: (p: string) => move(p) } : {}),
                ...(c.provider ? { provider: c.provider } : {}),
            });
            if (server) server.show(session, preview.origin);
            else {
                server = new GuiServer(session, preview.origin);
                await server.start();
                timer = setTimeout(end, OPEN_MS);
                server.onPages = (n) => {
                    pages = n;
                    if (n) clearTimeout(timer);
                    else closing();
                };
                const url = server.link();
                const where = (o.open ?? openWindow)(url);
                o.say(`${where === 'window' ? 'lumo-cli is open in its own window.' : 'lumo-cli is open in your browser.'} If you do not see it: ${url}\nClose the window or press Ctrl+C here to end.\n`);
            }
            let next: string | undefined;
            let making: Promise<Agent | undefined> | undefined;
            try {
                making = c.agent({
                    approve: session.approve,
                    askUser: session.askUser,
                    confirmContinue: session.confirmContinue,
                    confirmTrust: session.confirmTrust,
                    signIn: session.signIn,
                    onChange: (path, before) => session.noteChange(path, before),
                });
                // Making the agent can wait for the person (is this folder trusted?): the end must not wait with it.
                const agent = await Promise.race([making, ended]);
                if (!agent) return;
                session.start(agent);
                const mine = session;
                void c
                    .remaining()
                    .then((r) => r && mine.setRemaining(r))
                    .catch(() => undefined);
                const to = await Promise.race([moved, ended]);
                if (to) next = to;
            } finally {
                await session.close();
                await making?.catch(() => undefined);
                await c.done?.();
                preview.stop();
            }
            offerIcon = prefs.offerIcon; // not answered yet: asked again in the other folder
            if (next) now = await o.another!(next);
        }
    } finally {
        clearTimeout(timer);
        server?.stop();
    }
}
