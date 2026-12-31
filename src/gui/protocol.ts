/**
 * What the window and lumo-cli say to each other. The window gets a numbered list of events and rebuilds
 * itself from it (also after a reload); it sends commands, one POST each. On the wire each event is a line
 * `{n, t, e}`: its number, when it happened (ms), the event. The line `{live: true}` says that what came
 * before it had already happened when the page connected.
 */
import type { ApprovalAnswer } from '../agent/allowances.js';
import type { Question } from '../agent/tools/ask-user.js';

export interface GuiPrefs {
    /** Start the window instead of the terminal (lumo-cli --terminal still opens the terminal). */
    alwaysOpen: boolean;
    /** Ask, before the first message, whether to add the icon: until the person answers. */
    offerIcon?: boolean;
    view: GuiView;
}

/** The choices of View, as the page names them; a missing one is the default. */
export interface GuiView {
    tema?: string;
    colori?: string;
    testo?: string;
    fondo?: string;
    apertura?: string;
    moto?: string;
    tasti?: string;
    avvisi?: string;
}

/** A file Lumo changed in this session. `gone`: it is not in the folder any more. */
export interface GuiFile {
    path: string;
    /** The path as the person reads it: relative to the folder when inside it. */
    name: string;
    /** It did not exist before this session. */
    isNew: boolean;
    gone: boolean;
    /** Lines added and removed since the session began. */
    added: number;
    removed: number;
    /** The difference since the session began, as unifiedDiff() writes it. */
    diff: string[];
    /** What the last change alone added and removed, when it is not the whole difference. */
    last?: { added: number; removed: number; diff: string[] };
    /** No comparison line by line: not text, too large, or a command changed it and how it was before is not known. */
    opaque?: true;
    /** Whether the preview server can show it in a page, and where. */
    preview?: string;
}

export interface GuiState {
    version: string;
    cwd: string;
    folder: string;
    model: string;
    models: string[];
    /** The model that answers, when the choice is "auto". */
    served: string;
    effort: string;
    efforts: string[];
    thinking: boolean;
    mode: string;
    modes: string[];
    busy: boolean;
    /** 0..1, when known. */
    context?: number;
    contextWindow?: number;
    remaining?: { max?: number; lite?: number; images?: number };
    /** Turns are billed in API credits, not to the plan. */
    apiKey: boolean;
    provider?: string;
    undo?: { name: string; removes: boolean };
    redo?: { name: string; creates: boolean };
    prefs: GuiPrefs;
    /** Folders to go to: the Lumo folder first, then those used lately; not the one in use. */
    folders: { path: string; name: string; lumo?: boolean }[];
}

export interface GuiChange {
    path: string;
    name: string;
    isNew: boolean;
    added: number;
    removed: number;
    diff: string[];
}

export type GuiAsk =
    | { id: string; kind: 'approval'; tool: string; summary: string; command?: string; background?: boolean; args?: string; reason?: string; change?: GuiChange; choices: ApprovalAnswer[]; rule?: string }
    | { id: string; kind: 'questions'; questions: Question[] }
    | { id: string; kind: 'continue'; why: string }
    /** Proton's page opens in the browser at a yes; `error`: why the last try failed. */
    | { id: string; kind: 'signin'; error?: string }
    | { id: string; kind: 'trust'; folder: string; cwd: string; hooks: number; allow: number; files: string[] };

export type GuiEvent =
    | { type: 'state'; state: GuiState }
    /** `from`: how it was sent. `earlier`: said before this window opened. */
    | { type: 'user'; text: string; from: 'prompt' | 'steer' | 'queue'; images: number; files: string[]; earlier?: boolean }
    /** Messages Lumo has not read yet: `steer` at its next step, `queue` after this reply. */
    | { type: 'waiting'; items: { id: string; text: string; how: 'steer' | 'queue' }[] }
    | { type: 'turn_start' }
    | { type: 'turn_end'; ok: boolean; stopped: boolean; seconds: number }
    | { type: 'reasoning'; text: string }
    | { type: 'text'; text: string; earlier?: boolean }
    | { type: 'text_end' }
    | { type: 'tool'; id: string; name: string; label: string; from?: string; earlier?: boolean }
    | { type: 'tool_result'; id: string; content: string; isError: boolean; denied: boolean; seconds?: number; change?: GuiChange }
    | { type: 'image'; path: string; url: string }
    /** `path` was changed by tool call `call` (a write, or a command), by undo/redo, or by the review; `earlier`: before this window opened. */
    | { type: 'file'; file: GuiFile; call?: string; why: 'lumo' | 'command' | 'undo' | 'redo' | 'review' | 'earlier' }
    | { type: 'ask'; ask: GuiAsk }
    /** `answer`: a short word for the log ("y", "n", "always", "stopped"...). */
    | { type: 'ask_end'; id: string; answer: string; note?: string }
    | { type: 'notice'; text: string; label?: string; from?: string }
    | { type: 'error'; code: string; text: string; from?: string }
    | { type: 'continued'; prompts: number }
    /** Proton's page is open in the browser: its address, in case it did not appear. */
    | { type: 'signin'; url: string };

export type GuiCommand =
    | { do: 'send'; text: string; queue?: boolean; attachments?: { name: string; data: string }[] }
    | { do: 'stop' }
    | { do: 'answer'; id: string; answer?: ApprovalAnswer; answers?: { picked: string[]; own?: string }[] }
    /** Take back a message Lumo has not read. */
    | { do: 'unsend'; id: string }
    | { do: 'set'; model?: string; effort?: string; thinking?: boolean; mode?: string }
    | { do: 'undo' }
    | { do: 'redo' }
    | { do: 'prefs'; alwaysOpen?: boolean; offerIcon?: false; view?: GuiView }
    /** Work in another folder, a new conversation: this one, or the one chosen in the system's dialog. */
    | { do: 'folder'; path?: string };

/** What a command answers: `text` is the message given back by `unsend`, to edit it. */
/** `write`: there is no dialog here, the person writes the path. */
export type GuiReply = { ok: true; text?: string; write?: boolean } | { ok: false; error: string };
