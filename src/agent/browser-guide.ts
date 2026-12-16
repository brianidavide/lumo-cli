/**
 * How to drive a browser through an MCP server (chrome-devtools-mcp, Playwright MCP and the like),
 * given to Lumo when it first uses one. Seen live (15/12/2026, a Reddit post): Lumo found buttons with
 * one screenshot after another, wrote its own DevTools driver, killed the servers, and pasted Markdown
 * symbols into a rich editor. Given at the first browser call rather than always, so that requests
 * without a browser do not carry it.
 */
import type { LocalTool } from './tools/types.js';

/** A browser server's tools: something to click with, and a way to read or open pages. */
export function isBrowserTool(name: string, all: LocalTool[]): boolean {
    const m = /^mcp__([^_]+(?:_[^_]+)*)__(.+)$/.exec(name);
    if (!m) return false;
    const server = `mcp__${m[1]}__`;
    const tools = all.map((t) => t.definition.function.name).filter((n) => n.startsWith(server)).map((n) => n.slice(server.length));
    const has = (re: RegExp) => tools.some((t) => re.test(t));
    return has(/(^|_)click$/) && has(/snapshot|navigate/);
}

export const BROWSER_GUIDE =
    '[lumo-cli: how to use this browser well. Read the page as text with the snapshot tool (take_snapshot / browser_snapshot): ' +
    'it lists the elements with an id (uid/ref) for each. Act with click, fill, press_key and the like on those ids, then read the ' +
    'snapshot the action returns, or take a new one, to see what changed. Take a screenshot only when the look matters or the text ' +
    'does not explain what happened: never to find buttons, and not after every step. Use the browser only through these tools: ' +
    'do not start, stop or script browsers yourself. Rich text editors (posts, mail, comments) do not read Markdown: when the text is ' +
    'Markdown and the editor has a Markdown mode, switch to that mode first and only then fill in the text; otherwise use the ' +
    'editor\'s own formatting buttons. Then check in a snapshot that the formatting is really there before saying so. Do not submit, publish or send ' +
    'anything the user did not ask you to.]';

export type BrowserGuideMode = 'first' | 'prompt' | 'off';

/** How the guide is given: at the first browser call (default), always in the system prompt, or not at all. For measuring. */
export function browserGuideMode(): BrowserGuideMode {
    const v = process.env.LUMO_CLI_BROWSER_GUIDE;
    return v === 'prompt' || v === 'off' ? v : 'first';
}
