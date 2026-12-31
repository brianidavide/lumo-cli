#!/usr/bin/env node
/**
 * lumo-cli — unofficial agentic terminal client for Proton Lumo, using your Lumo plan.
 */
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, extname, join, resolve as resolvePath } from 'node:path';
import { createInterface } from 'node:readline';
import { banner, PromptFrame, violet, type StatusState } from './screen.js';
import { homedir } from 'node:os';
import { parseArgs } from 'node:util';

import { Allowances, type ApprovalAnswer } from '../agent/allowances.js';
import { Agent, LOW_QUOTA_RESERVE, PERMISSION_MODES, parseMode, TOOL_IMAGES_PREFIX, type AgentEvent, type ApprovalRequest, type PermissionMode } from '../agent/agent.js';
import { memoryDir, memoryFacts, memoryFiles, remember } from '../agent/memory.js';
import { loadSkills, skillDirs, type Skill } from '../agent/skills.js';
import { HookRunner, readSettings } from '../agent/hooks.js';
import { systemKeychain } from '../auth/keychain.js';
import { DEFAULT_SIGNATURE } from '../agent/sign.js';
import { createKey, defaultKeyName, deleteKey, listKeys } from '../auth/keys.js';
import { activeProvider, customProviders, deleteProviderKey, PRESETS, providerModels, providersFile, resolveProvider, saveProviderKey, setActiveProvider } from '../providers/index.js';
import { providerCompletion } from '../providers/openai.js';
import { disableProtonPlugins, enabledProtonPlugins, enableProtonPlugins, PROTON_CATALOG, protonPluginDirs } from '../proton-plugins/index.js';
import { KEYCHAIN_ACCOUNT as BRIDGE_KEYCHAIN_ACCOUNT, passwordFile as bridgePasswordFile, serveProtonMail } from '../mail/proton-mail.js';
import { addSchedule, loadSchedules, logFile, notify, removeSchedule, runSchedule, selfCommand } from './schedule.js';
import { compareVersions, installKind, latestVersion, selfUpdate, updateCommand, updateNotice } from './update.js';
import { FEEDBACK_CATEGORIES, sendFeedback, type FeedbackCategory } from '../lumo/feedback.js';
import { openBrowser } from './browser.js';
import { asset } from '../gui/assets.js';
import { makeLumoFolder } from '../gui/folders.js';
import { hasLauncher, makeLauncher, removeLauncher, staleLauncher } from '../gui/launcher.js';
import { firstMention, readPrefs, saveAlwaysOpen } from '../gui/prefs.js';
import { runGui, type GuiConversation } from '../gui/run.js';
import { inEditor, noWindowReason } from '../gui/window.js';
import { showHiddenText } from '../agent/hidden-text.js';
import { makeRoomBefore } from '../agent/room.js';
import { clipboardImage, Pastes } from './clipboard.js';
import { forgetAuth } from '../agent/mcp-oauth.js';
import { rulesFromSettings } from '../agent/rules.js';
import { isTrusted, projectNeedsTrust, trustFolder } from '../agent/trust.js';
import { compactLimit, DEFAULT_COMPACT_AT, KEEP_RECENT_TOKENS, CHARS_PER_TOKEN, parseCompactAt, parseTokens, usedTokens, type CompactAt } from '../agent/context.js';
import { attachBlocks, attachMentions } from '../agent/attachments.js';
import { ACP_MODES, eventToUpdates, mcpServersFromAcp, permissionRequest, promptFromBlocks, type SessionUpdate } from '../acp/translate.js';
import { commandDirs, expandCommand, loadCommands, type SlashCommand } from '../agent/commands.js';
import { agentDirs, DEFAULT_AGENT_MODELS, loadAgents, routeModel, type AgentDefinition, type AgentModelTable } from '../agent/subagents.js';
import { addMarketplace, addPlugin, autoUpdatePlugins, installedPlugins, listMarketplaces, readState, removeMarketplace, removePlugin, setPluginEnabled, updatePlugins } from '../agent/plugin-store.js';
import { discoverPlugins, dormantPluginsNote, pluginAgentModels, pluginCommandsDir, pluginAgentsDir, pluginHooks, pluginMcpConfig, pluginSkillsDir, type Plugin } from '../agent/plugins.js';
import { addPersonalServer, loadMcpConfigs, McpHub, mcpLogin, parseMcpConfig, personalMcpFile, personalServers, removePersonalServer, setPersonalServerDisabled, type McpServerConfig, type McpServerStatus } from '../agent/mcp.js';
import { isEphemeral, latestSession, listSessions, loadSession as loadSavedSession, loadTurns, renameSession, saveTurns, searchSessions, sessionMarkdown, setEphemeral, withProgressSaves } from '../agent/sessions.js';
import { interpretReply, type AskUser, type QuestionAnswer } from '../agent/tools/ask-user.js';
import { shellTool } from '../agent/tools/shell.js';
import { ALL_TOOLS } from '../agent/tools/index.js';
import { ApiError, LumoApi, NotSignedInError, setPreferredAuth } from '../auth/api.js';
import { apiKey, clearApiKey, saveApiKey, setApiKeyOverride } from '../auth/apikey.js';
import { fetchCreditsView, formatCredits, spending } from '../lumo/credits.js';
import { loginWithBrowser } from '../auth/fork.js';
import { clearSession, loadSession, saveSession, sessionStore } from '../auth/session.js';
import { CLI_VERSION, configDir, sessionsDir } from '../config.js';
import { DEFAULT_EFFORT, IMAGE_ASPECT_RATIOS, parseEffort, REASONING_EFFORTS, reasoningEffort, setEffort, type ClientType, type ImageAspectRatio } from '../lumo/body.js';
import { contextWindows, fetchLimits, fetchModels, servedModel } from '../lumo/client.js';
import { MODELS, type ModelChoice, type StreamUsage, type TurnImage } from '../lumo/types.js';
import { fetchUsage, formatUsage } from '../lumo/usage.js';
import { ndjsonWriter, StreamJsonEmitter } from '../output/stream-json.js';
import { unifiedDiff } from '../output/diff.js';
import { bold, contextShare, cyan, dim, green, prettyOutput, red, TextRenderer, yellow } from '../output/text.js';
import { approvalDetail, approvalQuestion, type ApprovalLook } from './approval.js';

const HELP = `lumo-cli ${CLI_VERSION} — unofficial terminal agent for Proton Lumo (uses your Lumo plan; an API key optionally)

Usage:
  lumo-cli login [--no-browser]     Sign in with your Proton account (opens the browser): your plan
  lumo-cli keys add                 Add a Lumo API key you already have (typed hidden, or piped in).
                                    The plan stays first: when its daily quota runs out, lumo-cli asks
                                    whether to go on with the key, billed in API credits
  lumo-cli keys forget              Forget the saved key on this computer (it stays valid on your account)
  lumo-cli logout                   Forget the local session and the saved API key
  lumo-cli status                   Show session, remaining usage and models
  lumo-cli usage [days]             Token usage per model (default: last 7 days)
  lumo-cli sessions                 Saved sessions, most recent first
  lumo-cli sessions search <words> [--all]   Search saved sessions (this folder; --all: every folder)
  lumo-cli export [id] [--json]     A saved session as Markdown (or JSON); default: the latest here
  lumo-cli trust [dir]              Use the hooks and allow rules in this folder's .lumo/ settings
  lumo-cli plugin add <owner/repo[#branch] | git URL | folder | name@marketplace>
                                    Install a plugin (Claude Code format, or .lumo-plugin); plugin list|remove|update|enable|disable <name>
  lumo-cli plugin marketplace add <owner/repo | git URL | folder>
                                    Add a marketplace (.claude-plugin or .lumo-plugin marketplace.json); marketplace list|remove <name>
  lumo-cli proton-plugins [list|enable|disable] <name>|all
                                    Proton's skill plugins from the Lumo apps (Writing, Engineering, Privacy…), off by default
  lumo-cli schedule add "<cron>" -p "<prompt>" [--name n] [--mode auto-edit|plan] [--notify]
                                    Run a prompt on a schedule (crontab or systemd timer); schedule list|run|log|remove <id>
  lumo-cli keys [create [name] [--days N] [--save] | delete <name|id>]
                                    Your Lumo API keys (needs the plan sign-in); --save keeps the new key for lumo-cli without printing it
  lumo-cli providers [set-key|remove-key <name>]   Other OpenAI-compatible services (openai, anthropic, openrouter, ollama, lmstudio, yours)
  lumo-cli models [--json]          Models of Lumo, or of the service given with --provider
  lumo-cli update [--check]         Update lumo-cli (or say the npm command); --check only looks
  lumo-cli mcp list                 MCP servers and their tools
  lumo-cli mcp add <name> <command> [args...]   Add a stdio MCP server (or: add <name> --url <url>)
  lumo-cli mcp remove <name>        Remove an MCP server
  lumo-cli mcp add proton-mail      Read and send Proton Mail through Proton Mail Bridge (asks for Bridge's settings)
  lumo-cli mcp login <name>         Sign in to a remote MCP server (OAuth in the browser); mcp logout <name> forgets it
  lumo-cli mcp enable|disable <name>  Turn a server on or off;  mcp tools <name>: its tools
  lumo-cli auth status --json       Machine-readable sign-in check
  lumo-cli [options] [prompt]       Interactive session (prompt optional)
  lumo-cli gui [options]            The same session in a window of its own (/gui moves an open one there).
                                    View, in the window, adds lumo-cli to your applications or removes it
  lumo-cli -p "prompt" [options]    Run one prompt and exit

Options:
      --api-key <key>       Use this Lumo API key for this run (also LUMO_API_KEY); billed in API credits
      --auth <plan|api-key> Which credential to use when both are saved (default: plan; also LUMO_CLI_AUTH)
      --provider <name>     Another OpenAI-compatible service instead of Lumo (openai, anthropic, openrouter, ollama, lmstudio,
                            or yours in providers.json); -m names its model. Plain JSON, no Lumo encryption or quota
      --base-url <url>      An OpenAI-compatible endpoint by address (with --provider: overrides its address)
  -m, --model <name>        ${MODELS.join(' | ')} (default: lumo-max)
      --no-thinking         Turn reasoning (thinking) off; it is on by default ("thinking": false in settings.json)
      --effort <level>      How hard Lumo thinks: medium | high | max (default: ${DEFAULT_EFFORT}; also LUMO_CLI_EFFORT, or "effort"
                            in settings.json). Less effort is faster and takes fewer messages
      --mode <mode>         ask (default) | auto-edit | yolo | plan
      --auto-edit           Same as --mode auto-edit: edit files without asking, ask before commands
      --yolo                Same as --mode yolo: run actions without asking
      --plan                Same as --mode plan: read-only
      --no-web              Disable Lumo's web search tools
      --no-images           Disable Lumo's image generation tools
      --cwd <dir>           Working directory (default: current)
      --append-system-prompt <text>  Extra instructions added to the system prompt
      --json-schema <json|file>  Answer only with JSON matching this schema (prints just the JSON; no tools)
      --aspect <ratio>      Generated images: 1:1 | 2:3 | 3:2 | 9:16 | 16:9
      --answer-now          When Lumo Max is busy, answer with Lite instead of waiting
      --no-title            Don't name new sessions automatically (naming uses one Lite message)
      --skill-dir <dir>     Also load skills from this folder (repeatable); always loaded:
                            ./.lumo/skills and ~/.config/lumo-cli/skills
      --mcp-config <json|file>  MCP servers, Claude Code schema {"mcpServers":{...}} (repeatable);
                            ~/.config/lumo-cli/mcp.json is always read unless --strict-mcp-config
      --no-hooks            Ignore hooks in ~/.config/lumo-cli/settings.json and .lumo/settings.json
      --plugin-dir <dir>    Load a Claude Code plugin from this folder (repeatable)
      --claude-plugins      Also load the plugins installed and enabled in Claude Code
      --compact-at <80%|100k>   Make room in the context at this share or size (default 85%): first old tool
                            output is cleared, then the older part is summarized (also compactAt in settings.json)
      --context-window <n>  Context window in tokens, when the models list does not say it (contextWindow)
      --max-turns <n>       At most n Lumo messages per prompt (default: no limit, Lumo works until it is done)
      --quota-reserve <n>   Stop and ask when the plan has n messages left during a task (default ${LOW_QUOTA_RESERVE}; 0 never;
                            quotaReserve in settings.json). Without anyone to ask (-p), the task stops there
      --terminal            Start in the terminal also when the window is set to open by itself ("gui": true in settings.json)
      --acp                 Speak the Agent Client Protocol on stdio (Zed and other ACP editors)
      --session-id <id>     Use this session id (new session)
  -r, --resume <id>         Resume a saved session
  -c, --continue            Resume the latest session saved in this folder
  -n, --name <title>        Title for the session (no automatic title)
      --no-save             Do not save this session on disk (and no automatic title)
  -o, --output-format <f>   text (default) | stream-json
      --input-format <f>    text (default) | stream-json (NDJSON turns on stdin)
  -v, --version             Print version
  -h, --help                Show this help

Interactive commands:
  /model <name>       switch model            /mode <m>          ask | auto-edit | yolo | plan (Shift+Tab cycles)
  /compact [focus]    summarize to save room  /rewind [n]        undo the last n exchanges
  /fork               continue in a copy      /sessions          saved sessions
  /export [file]      save this session as Markdown
  /rename <title>     name this session       /remember <note>   add a note to ./LUMO.md
  /memory             notes files and Lumo's memory               /init   Lumo writes a first LUMO.md
  /terse [on|off]     shortest answers
  /feedback up|down [style|wrong|instructions|unsafe] [comment]   rate the last answer (asks before sending it)
  /sign [on|off]      end Lumo's commits with Co-authored-by: Lumo (off by default)
  /image <file>       attach an image          /usage, /limits    usage, API credits, remaining quota
  !<command>          run a shell command yourself; its output goes with your next message
  /undo               undo Lumo's last file change
  /gui                go on with this conversation in a window
  /mcp                MCP servers and their tools
  /agents             sub-agents and the model each one uses
  /plugins            loaded plugins
  /commands           custom commands (.lumo/commands, plugins); run them as /<name> [args]
  /skills             list local skills       /thinking, /effort, /clear, /help, /exit
`;

interface Options {
    /** Look for a new version once a day at the start of an interactive session. */
    updateCheck?: boolean;
    /** Update installed plugins once a day at the start of an interactive session (settings "pluginAutoUpdate", LUMO_CLI_NO_PLUGIN_UPDATE=1). */
    pluginAutoUpdate?: boolean;
    /** Co-authored-by trailer for Lumo's commits (--sign, settings "sign", /sign). */
    sign?: string;
    /** Ring the terminal bell when a long turn ends (settings "bell", LUMO_CLI_BELL=0). */
    bell?: boolean;
    /** Show what lumo-cli does in the terminal tab title (settings "terminalTitle"). */
    terminalTitle?: boolean;
    /** When to make room in the context (--compact-at, settings compactAt). */
    compactAt: CompactAt;
    /** Overrides the context window of the models list (--context-window, settings contextWindow). */
    contextWindow?: number;
    model: ModelChoice;
    thinking: boolean;
    mode: PermissionMode;
    web: boolean;
    images: boolean;
    cwd: string;
    sessionId: string;
    resume: boolean;
    /** Title for a new session (-n/--name). */
    name?: string;
    outputFormat: 'text' | 'stream-json';
    inputFormat: 'text' | 'stream-json';
    clientType: ClientType;
    appendSystemPrompt?: string;
    answerNow: boolean;
    aspect?: ImageAspectRatio;
    jsonSchema?: { name: string; schema: Record<string, unknown> };
    titles: boolean;
    skillDirs: string[];
    mcpConfigs: string[];
    strictMcp: boolean;
    noHooks: boolean;
    pluginDirs: string[];
    claudePlugins: boolean;
    maxTurns?: number;
    /** Plan messages left at which a running task stops to ask (0: never). */
    quotaReserve?: number;
}

/** Connected MCP servers of this process; closed on exit. */
let mcpHub: McpHub | undefined;
let loadedPlugins: Plugin[] = [];
let loadedSkills: Skill[] = [];
let loadedAgents: AgentDefinition[] = [];
let loadedCommands: SlashCommand[] = [];

/** `/init`: Lumo looks at the project and writes (or improves) its LUMO.md. */
function initPrompt(cwd: string, extra: string): string {
    const existing = memoryFiles(cwd).filter((f) => f.scope === 'project').map((f) => f.path);
    return (
        `Look at this project and write LUMO.md in ${cwd}: the notes you will be given at the start of every session here. ` +
        (existing.length ? `There are notes already (${existing.join(', ')}): read them, keep what is still true, do not repeat them. ` : '') +
        'Explore first (list the folders, read the README, the package or build files, the CI and a few central source files). ' +
        'Then write, briefly: what the project is; the commands to build, test, lint and run (exactly as they are run here); ' +
        'the layout of the code and where the main parts are; the conventions that the code follows and a newcomer would get ' +
        'wrong. Only what is true of this project and not obvious from a file name: no generic advice. ' +
        'Under 100 lines. When done, say in two lines what you wrote.' +
        (extra ? `\nThe user adds: ${extra}` : '')
    );
}

/** A custom command line (`/name args`) expanded to its prompt, or undefined when it is not one. */
async function customCommand(line: string, cwd: string): Promise<string | undefined> {
    const m = /^\/(\S+)\s*([\s\S]*)$/.exec(line.trim());
    if (!m) return undefined;
    const cmd = loadedCommands.find((c) => c.name === m[1]) ?? loadedCommands.filter((c) => c.name.split(':').pop() === m[1]).at(0);
    if (!cmd && m[1] === 'init') return initPrompt(cwd, m[2]!.trim());
    return cmd ? expandCommand(cmd, m[2]!.trim(), cwd) : undefined;
}

async function connectMcp(opts: Options, quiet: boolean, extra: Record<string, McpServerConfig> = {}): Promise<McpHub> {
    // --strict-mcp-config: only the configs given on the command line, not the personal file or plugins.
    const configs = { ...(opts.strictMcp ? {} : extra), ...(await loadMcpConfigs(opts.mcpConfigs, opts.cwd, !opts.strictMcp)) };
    const hub = await McpHub.connect(configs, opts.cwd);
    if (!quiet) {
        for (const st of hub.status) if (!st.ok) process.stderr.write(yellow(`MCP server "${st.name}" not available: ${st.error}\n`));
    }
    return hub;
}

/** `--json-schema` takes inline JSON or a file path; the schema may be wrapped as {name, schema}. */
async function loadJsonSchema(arg: string): Promise<{ name: string; schema: Record<string, unknown> }> {
    let text = arg.trim();
    if (!text.startsWith('{')) text = await readFile(arg, 'utf8').catch(() => fail(`cannot read schema file "${arg}"`));
    let parsed: Record<string, unknown>;
    try {
        parsed = JSON.parse(text) as Record<string, unknown>;
    } catch (error) {
        fail(`--json-schema is not valid JSON: ${(error as Error).message}`);
    }
    if (parsed.schema && typeof parsed.schema === 'object') {
        return { name: typeof parsed.name === 'string' ? parsed.name : 'answer', schema: parsed.schema as Record<string, unknown> };
    }
    return { name: 'answer', schema: parsed };
}

function fail(msg: string): never {
    if (iconLog && process.platform === 'win32') {
        const said = `${msg}\n\n${iconLog}`.replace(/'/g, "''");
        spawn('powershell.exe', ['-NoProfile', '-STA', '-Command', `Add-Type -AssemblyName System.Windows.Forms; [void][Windows.Forms.MessageBox]::Show('${said}','lumo-cli could not start')`], { detached: true, windowsHide: true, stdio: 'ignore' }).unref();
    } else if (iconLog) notify('lumo-cli could not start', `${msg} (${iconLog})`);
    process.stderr.write(`${red('error:')} ${msg}\n`);
    process.exit(1);
}

async function cmdLogin(noBrowser: boolean): Promise<void> {
    process.stdout.write('Signing in to Proton for Lumo.\n');
    const session = await loginWithBrowser({
        onUrl: (url) => {
            process.stdout.write(`\nOpen this link to sign in (any browser, any device):\n\n  ${url}\n\nWaiting for you to finish signing in…\n`);
            if (!noBrowser) openBrowser(url);
        },
    });
    await saveSession(session);
    process.stdout.write(`\nSigned in. Session saved.\n`);
    try {
        const api = await LumoApi.fromStoredSession();
        const limits = await fetchLimits(api);
        process.stdout.write(`Remaining usage: ${JSON.stringify(limits)}\n`);
    } catch (error) {
        process.stdout.write(yellow(`Signed in, but checking Lumo access failed: ${(error as Error).message}\n`));
    }
}

/** Read a key from stdin (piped) or typed without echo, check it against the API host, save it. */
/** `keys add`: save a key the user already has. Never from an argument, which would stay in the shell history. */
async function cmdKeysAdd(given?: string): Promise<void> {
    let key = given?.trim() || process.env.LUMO_API_KEY?.trim() || '';
    if (!key && !process.stdin.isTTY) {
        const chunks: Buffer[] = [];
        for await (const c of process.stdin) chunks.push(c as Buffer);
        key = Buffer.concat(chunks).toString('utf8').trim();
    }
    if (!key) key = (await readHidden('Lumo API key (input hidden): ')).trim();
    if (!key) fail('no key given');
    // GET /v1/models answers without a key, and a chat request costs credits: the key is checked on first use.
    const where = await saveApiKey(key);
    process.stdout.write(
        `Saved in ${where} (checked on first use).\n` +
            ((await loadSession())
                ? dim(
                      "Your plan stays the default. When its daily quota runs out during a task, lumo-cli asks whether to go on with this key (API credits); --auth api-key (or LUMO_CLI_AUTH=api-key) uses the key from the start.\n"
                  )
                : yellow('No plan sign-in: sessions will use this key and API credits. Run `lumo-cli login` to use your plan.\n')) +
            dim('The status line shows the credits each session spends; `lumo-cli status` shows the month.\n')
    );
}

function readHidden(prompt: string): Promise<string> {
    return new Promise((done) => {
        const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
        const write = (rl as unknown as { _writeToOutput: (s: string) => void })._writeToOutput.bind(rl);
        let muted = false;
        (rl as unknown as { _writeToOutput: (s: string) => void })._writeToOutput = (s: string) => {
            if (!muted) write(s);
        };
        rl.question(prompt, (answer) => {
            process.stdout.write('\n');
            rl.close();
            done(answer);
        });
        muted = true;
    });
}

async function cmdStatus(): Promise<void> {
    const session = await loadSession();
    const key = await apiKey();
    if (!session && !key) fail('not signed in. Run `lumo-cli login` (your plan), then `lumo-cli keys add` for an API key.');
    if (session) process.stdout.write(`Session: ${session.uid.slice(0, 8)}… (signed in ${session.createdAt}) · stored in ${await sessionStore()}\n`);
    if (key) {
        const where = key.source === 'stored' ? 'saved' : key.source === 'env' ? 'LUMO_API_KEY' : '--api-key';
        process.stdout.write(`API key: ${key.key.length > 16 ? `…${key.key.slice(-4)}` : "(set)"} (${where})\n`);
    }
    const api = await LumoApi.fromStoredSession();
    process.stdout.write(
        api.mode === 'plan'
            ? `In use: your plan (chat quota)${key ? dim(' · the API key is used with --auth api-key') : ''}\n`
            : yellow(`In use: API key — billed in API credits, not your plan's quota\n`)
    );
    if (key) {
        const view = await fetchCreditsView(await LumoApi.accountSession());
        const parts = [
            view.balance !== undefined ? `${formatCredits(view.balance)} left` : '',
            view.month !== undefined ? `${formatCredits(view.month)} spent this month` : '',
        ].filter(Boolean);
        process.stdout.write(
            parts.length
                ? `API credits: ${parts.join(' · ')}${view.balance === undefined ? dim(' (Proton does not show the balance for this plan)') : ''}\n`
                : dim('API credits: sign in with `lumo-cli login` to see the balance and the month\'s spending\n')
        );
    }
    if (api.mode === 'plan') {
        try {
            process.stdout.write(`Remaining usage: ${JSON.stringify(await fetchLimits(api))}\n`);
        } catch (error) {
            process.stdout.write(red(`Limits: ${(error as Error).message}\n`));
        }
    }
    try {
        const models = await fetchModels(api);
        process.stdout.write(
            `Models: ${models.map((m) => { const w = m.max_context_length ?? m.context_window; return `${m.id}${w ? ` (${Math.round(w / 1024)}k context)` : ''}`; }).join(', ') || '(none listed)'}\n`
        );
    } catch (error) {
        process.stdout.write(red(`Models: ${(error as Error).message}\n`));
    }
}

let windowsCache: Promise<Map<string, number>> | undefined;
/** The models' context windows, fetched once per process (empty when the list cannot be read). */
function windowsOnce(api: LumoApi): Promise<Map<string, number>> {
    const other = activeProvider();
    if (other) {
        // Another service: its context window for every model name the renderer may ask about.
        windowsCache ??= (async () => {
            const known =
                other.context_window ??
                (await providerModels(other, AbortSignal.timeout(5000)).then(
                    (list) => list.find((m) => m.id === other.model)?.context_window,
                    () => undefined
                )) ??
                128_000;
            return new Map([...MODELS, ...MODELS.map(servedModel)].map((m) => [m, known]));
        })();
        return windowsCache;
    }
    windowsCache ??= contextWindows(api).catch(() => new Map<string, number>());
    return windowsCache;
}

/** The question asked once in a folder whose own .lumo settings have hooks or allow rules. */
type ConfirmTrust = (need: { hooks: number; allow: number; files: string[] }) => Promise<boolean>;

function trustQuestion(need: { hooks: number; allow: number; files: string[] }, cwd: string): string {
    const what = [need.hooks ? `${need.hooks} hook(s) (commands lumo-cli runs)` : '', need.allow ? `${need.allow} allow rule(s) (actions run without asking)` : '']
        .filter(Boolean)
        .join(' and ');
    return `${yellow('This folder has its own lumo-cli settings')} with ${what}:\n${need.files.map((f) => `  ${f}`).join('\n')}\nTrust ${cwd} and use them? [y/N] `;
}

async function makeAgent(opts: Options, approve?: (req: ApprovalRequest) => Promise<boolean>, askUser?: AskUser, confirmTrust?: ConfirmTrust): Promise<Agent> {
    let trusted = await isTrusted(opts.cwd);
    if (!trusted) {
        const need = await projectNeedsTrust(opts.cwd);
        if (need.hooks || need.allow) {
            if (confirmTrust && (await confirmTrust(need))) {
                await trustFolder(opts.cwd);
                trusted = true;
            } else {
                process.stderr.write(
                    dim(`lumo-cli: the hooks and allow rules in this folder's .lumo/ settings are off until you trust it (lumo-cli trust).\n`)
                );
            }
        }
    }
    const api = await LumoApi.fromStoredSession();
    const settings = await readSettings(opts.cwd);
    const rules = rulesFromSettings(settings, trusted);
    if (rules.invalid.length) process.stderr.write(yellow(`lumo-cli: permission rules not understood: ${rules.invalid.join(', ')}\n`));
    const claudePlugins = opts.claudePlugins || settings.some((x) => (!x.project || trusted) && x.data.claudePlugins === true);
    const found = await discoverPlugins([...opts.pluginDirs, ...(await protonPluginDirs().catch(() => []))], opts.cwd, claudePlugins, await installedPlugins().catch(() => []));
    for (const p of found) if (p.problem) process.stderr.write(yellow(`lumo-cli: plugin ${p.name} not loaded: ${p.problem}\n`));
    const plugins = found.filter((p) => !p.problem);
    const skills = [
        ...(await loadSkills(skillDirs(opts.cwd, opts.skillDirs))),
        ...(await Promise.all(plugins.map((p) => loadSkills([pluginSkillsDir(p)], p.name)))).flat(),
    ];
    const pluginMcp: Record<string, McpServerConfig> = {};
    for (const p of plugins) {
        const text = await pluginMcpConfig(p);
        if (text) Object.assign(pluginMcp, parseMcpConfig(text, { CLAUDE_PLUGIN_ROOT: p.root, LUMO_PLUGIN_ROOT: p.root }));
    }
    mcpHub ??= await connectMcp(opts, opts.outputFormat === 'stream-json', pluginMcp);
    const setupNote = [loadedNote(plugins, mcpHub.status), await dormantPluginsNote(plugins, claudePlugins)].filter(Boolean).join('\n');
    const hooks = new HookRunner({
        cwd: opts.cwd,
        sessionId: opts.sessionId,
        transcriptPath: join(sessionsDir(), `${opts.sessionId}.json`),
        permissionMode: opts.mode === 'yolo' ? 'bypassPermissions' : opts.mode === 'auto-edit' ? 'acceptEdits' : opts.mode === 'plan' ? 'plan' : 'default',
    });
    if (!opts.noHooks) {
        await hooks.loadSettings(trusted);
        for (const p of plugins) {
            const h = await pluginHooks(p);
            if (h) hooks.add(h, `plugin ${p.name}`, p.root);
        }
    }
    // Plugins' own rows first, so the user's settings can override them.
    const agentModels = Object.assign(
        {},
        DEFAULT_AGENT_MODELS,
        ...plugins.map(pluginAgentModels),
        ...settings.map((x) => (x.data.agentModels as AgentModelTable | undefined) ?? {})
    ) as AgentModelTable;
    const agents = [
        ...(await loadAgents(agentDirs(opts.cwd))),
        ...(await Promise.all(plugins.map((p) => loadAgents([pluginAgentsDir(p)], p.name)))).flat(),
    ];
    loadedCommands = [
        ...(await loadCommands(commandDirs(opts.cwd))),
        ...(await Promise.all(plugins.map((p) => loadCommands([pluginCommandsDir(p)], p.name)))).flat(),
    ];
    loadedPlugins = plugins;
    loadedSkills = skills;
    loadedAgents = agents;
    const windows = await windowsOnce(api);
    const other = activeProvider();
    const agent: Agent = new Agent({
        ...(other ? { completer: providerCompletion(other) } : {}),
        ...(opts.sign ? { sign: opts.sign } : {}),
        contextLimit: () => compactLimit(opts.compactAt, opts.contextWindow ?? windows.get(servedModel(agent.model))),
        contextWindow: () => opts.contextWindow ?? windows.get(servedModel(agent.model)),
        ...(opts.maxTurns ? { maxRounds: opts.maxTurns } : {}),
        ...(opts.quotaReserve !== undefined ? { quotaReserve: opts.quotaReserve } : {}),
        ...(agents.length ? { agents, agentModels } : {}),
        ...(hooks.count() ? { hooks } : {}),
        ...(rules.count() ? { rules } : {}),
        skills,
        extraTools: mcpHub.tools,
        api,
        cwd: opts.cwd,
        model: opts.model,
        reasoning: opts.thinking,
        mode: opts.mode,
        webSearch: opts.web,
        images: opts.images,
        clientType: opts.clientType,
        answerNow: opts.answerNow ? 'auto' : 'off',
        ...(opts.aspect ? { imageAspectRatio: opts.aspect } : {}),
        ...(opts.jsonSchema ? { jsonSchema: opts.jsonSchema } : {}),
        ...(opts.appendSystemPrompt ? { appendSystemPrompt: opts.appendSystemPrompt } : {}),
        ...(setupNote ? { setupNote } : {}),
        ...(approve ? { approve } : {}),
        ...(askUser ? { askUser } : {}),
    });
    if (opts.resume) {
        const turns = await loadTurns(opts.sessionId);
        if (!turns) fail(`no saved session "${opts.sessionId}"`);
        agent.turns = turns;
    }
    return agent;
}

/** A save during a request that fails is reported, and the request goes on. */
const saveFailed = (err: unknown) => process.stderr.write(`lumo-cli: could not save the session: ${err instanceof Error ? err.message : String(err)}\n`);

/** ACP (Agent Client Protocol) over stdio, for Zed and other ACP editors. */
async function runAcp(base: Options): Promise<void> {
    const acp = await import('@agentclientprotocol/sdk');
    type Session = { agent: Agent; cwd: string; abort?: AbortController; always: Set<string>; hub?: McpHub };
    const sessions = new Map<string, Session>();
    let client: { request: (m: string, p: unknown) => Promise<any>; notify: (m: string, p: unknown) => Promise<void> } | undefined;
    const update = (sessionId: string, u: SessionUpdate) => client?.notify('session/update', { sessionId, update: u });

    const open = async (sessionId: string, cwd: string, mcpServers: unknown[], resume: boolean): Promise<Session> => {
        const servers = mcpServersFromAcp(mcpServers ?? []);
        const opts: Options = {
            ...base,
            cwd,
            sessionId,
            resume,
            outputFormat: 'stream-json',
            mcpConfigs: [...base.mcpConfigs, ...(Object.keys(servers).length ? [JSON.stringify({ mcpServers: servers })] : [])],
        };
        const session: Session = { cwd, always: new Set(), agent: undefined as unknown as Agent };
        mcpHub = undefined; // one MCP hub per session: the editor gives each session its servers
        session.agent = await makeAgent(opts, async (req) => {
            if (!req.reason && session.always.has(req.name)) return true;
            if (!client) return false;
            const res = await client.request('session/request_permission', { sessionId, ...permissionRequest(req, `perm-${randomUUID()}`, cwd) });
            const choice = res?.outcome?.outcome === 'selected' ? String(res.outcome.optionId) : 'cancelled';
            if (choice === 'allow_always') session.always.add(req.name);
            return choice === 'allow_once' || choice === 'allow_always';
        });
        session.hub = mcpHub;
        sessions.set(sessionId, session);
        return session;
    };
    const modes = (agent: Agent) => ({ currentModeId: agent.mode, availableModes: ACP_MODES.map((m) => ({ ...m })) });

    const app = acp
        .agent({ name: 'lumo-cli', version: CLI_VERSION } as never)
        .onConnect(((ctx: { client: typeof client }) => {
            client = ctx.client;
        }) as never)
        .onRequest('initialize' as never, (async () => {
            const signedIn = Boolean(await loadSession());
            return {
                protocolVersion: acp.PROTOCOL_VERSION,
                agentCapabilities: { loadSession: true, promptCapabilities: { image: true, embeddedContext: true }, mcpCapabilities: { http: true, sse: true } },
                agentInfo: { name: 'lumo-cli', title: 'Lumo (lumo-cli)', version: CLI_VERSION },
                authMethods: signedIn ? [] : [{ id: 'lumo-login', name: 'Sign in to Proton', description: 'Run `lumo-cli login` in a terminal, then try again.' }],
            };
        }) as never)
        .onRequest('authenticate' as never, (async () => {
            if (!(await loadSession())) throw acp.RequestError.authRequired(undefined, 'Not signed in: run `lumo-cli login` in a terminal.');
            return {};
        }) as never)
        .onRequest('session/new' as never, (async ({ params, client: c }: { params: { cwd: string; mcpServers: unknown[] }; client: typeof client }) => {
            client ??= c;
            const sessionId = randomUUID();
            const s = await open(sessionId, params.cwd, params.mcpServers, false);
            return { sessionId, modes: modes(s.agent) };
        }) as never)
        .onRequest('session/load' as never, (async ({ params, client: c }: { params: { sessionId: string; cwd: string; mcpServers: unknown[] }; client: typeof client }) => {
            client ??= c;
            const s = await open(params.sessionId, params.cwd, params.mcpServers, true);
            // Replay the conversation so the editor shows it.
            for (const t of s.agent.turns) {
                if (t.role === 'user' && !t.content.startsWith(TOOL_IMAGES_PREFIX)) await update(params.sessionId, { sessionUpdate: 'user_message_chunk', content: { type: 'text', text: t.content } });
                else if (t.role === 'assistant' && t.content) await update(params.sessionId, { sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: t.content } });
            }
            return { modes: modes(s.agent) };
        }) as never)
        .onRequest('session/set_mode' as never, (async ({ params }: { params: { sessionId: string; modeId: string } }) => {
            const s = sessions.get(params.sessionId);
            if (!s) throw new Error(`unknown session ${params.sessionId}`);
            const mode = parseMode(params.modeId);
            if (!mode) throw new Error(`unknown mode ${params.modeId}`);
            s.agent.setMode(mode);
            await update(params.sessionId, { sessionUpdate: 'current_mode_update', currentModeId: mode });
            return {};
        }) as never)
        .onRequest('session/prompt' as never, (async ({ params }: { params: { sessionId: string; prompt: unknown[] } }) => {
            const s = sessions.get(params.sessionId);
            if (!s) throw new Error(`unknown session ${params.sessionId}`);
            const blocks = promptFromBlocks(params.prompt, s.cwd);
            const attached = await attachMentions(blocks.text, s.cwd);
            const images = [...blocks.images, ...attached.images];
            s.abort = new AbortController();
            let end: { isError: boolean; text: string } | undefined;
            let errorCode = '';
            await withProgressSaves(
                s.agent,
                () => saveTurns(params.sessionId, s.cwd, s.agent.turns),
                () =>
                    s.agent.run(
                        attached.text,
                        (e) => {
                            if (e.type === 'turn_end') end = e;
                            if (e.type === 'error') errorCode = e.code;
                            for (const u of eventToUpdates(e, s.cwd)) void update(params.sessionId, u);
                        },
                        s.abort!.signal,
                        images.length ? images : undefined
                    ),
                saveFailed
            );
            const cancelled = s.abort.signal.aborted;
            s.abort = undefined;
            await saveTurns(params.sessionId, s.cwd, s.agent.turns);
            return { stopReason: cancelled ? 'cancelled' : errorCode === 'max_rounds' ? 'max_turn_requests' : end?.isError && errorCode === 'refusal' ? 'refusal' : 'end_turn' };
        }) as never)
        .onNotification('session/cancel' as never, (({ params }: { params: { sessionId: string } }) => {
            sessions.get(params.sessionId)?.abort?.abort();
        }) as never);

    const output = new WritableStream<Uint8Array>({ write: (chunk) => void process.stdout.write(chunk) });
    const input = new ReadableStream<Uint8Array>({
        start(controller) {
            process.stdin.on('data', (d: Buffer) => controller.enqueue(new Uint8Array(d)));
            process.stdin.on('end', () => controller.close());
        },
    });
    const conn = app.connect(acp.ndJsonStream(output, input));
    await conn.closed;
    await Promise.all([...sessions.values()].map((s) => s.hub?.close()));
}

/** One-shot `-p` with text output. */
async function runPrint(opts: Options, prompt: string): Promise<void> {
    const renderer = new TextRenderer();
    renderer.contextWindow = opts.contextWindow ?? (await windowsOnce(await LumoApi.fromStoredSession())).get(servedModel(opts.model));
    const tty = process.stdin.isTTY;
    const reader = lineReader();
    const agent = await makeAgent(
        opts,
        tty ? ttyApprover() : undefined,
        tty ? terminalAskUser(reader) : undefined,
        tty ? async (need) => /^y(es)?$/i.test((await reader(trustQuestion(need, opts.cwd))).trim()) : undefined
    );
    const ac = new AbortController();
    process.once('SIGINT', () => ac.abort());
    let isError = false;
    let finalText = '';
    prompt = (await customCommand(prompt, opts.cwd)) ?? prompt;
    const attached = await attachMentions(prompt, opts.cwd);
    for (const note of attached.notes) process.stderr.write(dim(`${note}\n`));
    await withProgressSaves(
        agent,
        () => saveTurns(opts.sessionId, opts.cwd, agent.turns, opts.name),
        () =>
            agent.run(attached.text, (e) => {
                if (e.type === 'turn_end') {
                    isError = e.isError;
                    finalText = e.text;
                }
                // With --json-schema stdout carries only the JSON answer; progress goes to stderr if verbose.
                if (!opts.jsonSchema) renderer.handle(e);
                else if (e.type === 'error') process.stderr.write(`${red(`✗ ${e.message}`)}\n`);
            }, ac.signal, attached.images.length ? attached.images : undefined),
        saveFailed
    );
    if (opts.jsonSchema) process.stdout.write(`${finalText.trim()}\n`);
    // What the run cost with an API key, on stderr so it never mixes with the answer.
    if (spending.steps) process.stderr.write(dim(`API credits: ${formatCredits(spending.total)} spent by this run\n`));
    await saveTurns(opts.sessionId, opts.cwd, agent.turns, opts.name);
    process.exitCode = isError ? 1 : 0;
}

/** One conversation of the window: `opts.cwd` is its folder, `given` the terminal's agent when it comes from there. */
async function windowConversation(opts: Options, given?: Agent): Promise<GuiConversation & { model(): ModelChoice }> {
    // Not signed in: the window asks.
    let api = await LumoApi.fromStoredSession().catch((e: unknown) => {
        if (e instanceof NotSignedInError) return undefined;
        throw e;
    });
    let windows: Awaited<ReturnType<typeof windowsOnce>> = api ? await windowsOnce(api) : new Map();
    const provider = activeProvider();
    let agent: Agent | undefined = given;
    let usage: StreamUsage | undefined;
    let titled = Boolean(opts.name) || Boolean((await loadSavedSession(opts.sessionId))?.title);
    let titling: Promise<unknown> = Promise.resolve();
    let name = opts.name;
    const contextWindow = () => opts.contextWindow ?? (agent && windows.get(servedModel(agent.model)));
    return {
        cwd: opts.cwd,
        model: () => agent?.model ?? opts.model,
        agent: async (side) => {
            if (!api) {
                const signed = await side.signIn(async (onUrl, signal) => {
                    await saveSession(await loginWithBrowser({ signal, onUrl: (url) => (onUrl(url), openBrowser(url)) }));
                });
                if (!signed) return undefined;
                api = await LumoApi.fromStoredSession();
                windows = await windowsOnce(api);
            }
            agent ??= await makeAgent(opts, side.approve, side.askUser, side.confirmTrust);
            agent.setPerson({ approve: side.approve, askUser: side.askUser, confirmContinue: side.confirmContinue, onChange: side.onChange });
            return agent;
        },
        contextWindow,
        expand: (line) => customCommand(line, opts.cwd),
        apiKey: () => !provider && Boolean(agent) && !agent!.onPlan,
        ...(provider ? { provider: provider.name } : {}),
        remaining: async () => (api?.mode === 'plan' ? ((await fetchLimits(api!)) as StatusState['remaining']) : undefined),
        runTurn: async (a, text, images, onEvent, signal) => {
            const save = async () => {
                await saveTurns(opts.sessionId, opts.cwd, a.turns, name);
                name = undefined;
            };
            const say = (message: string, failed?: boolean) => onEvent(failed ? { type: 'error', code: 'compact', message } : { type: 'notice', message });
            if (await makeRoomBefore(a, { limit: compactLimit(opts.compactAt, contextWindow()), usedTokens: usedTokens(usage), window: contextWindow(), signal, save, say })) usage = undefined;
            await withProgressSaves(
                a,
                save,
                () =>
                    a.run(
                        text,
                        (e) => {
                            if (e.type === 'turn_end' && e.usage) usage = e.usage;
                            onEvent(e);
                        },
                        signal,
                        images.length ? images : undefined
                    ),
                saveFailed
            );
            await save();
            if (opts.titles && !titled) {
                titled = true;
                titling = a.title().then(
                    (title) => (title ? saveTurns(opts.sessionId, opts.cwd, a.turns, title) : undefined),
                    () => undefined
                );
            }
        },
        done: async () => {
            await Promise.race([titling, new Promise((r) => setTimeout(r, 10_000).unref())]);
            if (agent?.turns.length) process.stdout.write(dim(isEphemeral() ? 'Session not saved (--no-save).\n' : `Session saved. Resume with: lumo-cli -r ${opts.sessionId} (add gui for the window)\n`));
        },
    };
}

/** Turns the window on (it opens by itself, and has an icon among the applications) or off. Returns where the icon is. */
async function setWindow(on: boolean): Promise<string | undefined> {
    if (!on) {
        await removeLauncher();
        await saveAlwaysOpen(false);
        return undefined;
    }
    await saveAlwaysOpen(true);
    return drawIcon();
}

const drawIcon = async (): Promise<string> => makeLauncher(await selfCommand(), CLI_VERSION, async (name) => (await asset(`icon/${name}`))?.body);

/** The window (`lumo-cli gui`, the icon), or the terminal's conversation moved into it (`/gui`, with its agent). */
async function runWindow(opts: Options, given?: Agent, fromIcon = false): Promise<void> {
    const stop = new AbortController();
    const interrupt = () => stop.abort();
    process.once('SIGINT', interrupt);
    process.once('SIGTERM', interrupt);
    try {
        let current = await windowConversation(opts, given);
        await runGui({
            ...current,
            signal: stop.signal,
            fromIcon,
            say: (text) => void process.stdout.write(dim(text)),
            saveAlwaysOpen: async (on) => void (await setWindow(on)),
            // Once, here or in the terminal; a conversation already begun has no first screen to ask on.
            offerIcon: async () => !given && !opts.resume && !(await hasLauncher()) && (await firstMention()),
            another: async (cwd) => {
                await mcpHub?.close();
                mcpHub = undefined; // its servers were started for the other folder
                const { name: _name, ...rest } = opts;
                current = await windowConversation({ ...rest, cwd, sessionId: randomUUID(), resume: false, model: current.model() });
                return current;
            },
        });
    } finally {
        process.off('SIGINT', interrupt);
        process.off('SIGTERM', interrupt);
    }
}

/**
 * The icon has no terminal: what goes wrong is kept in a file and said by the system. On Windows the link opens a
 * console: lumo-cli starts itself again without one, and that one closes. True: another process goes on.
 */
async function startedFromIcon(): Promise<boolean> {
    if (process.platform === 'win32' && process.env.LUMO_CLI_ICON !== '1') {
        const [cmd, ...args] = await selfCommand();
        spawn(cmd!, [...args, ...process.argv.slice(2)], { detached: true, windowsHide: true, stdio: 'ignore', env: { ...process.env, LUMO_CLI_ICON: '1' } }).unref();
        return true;
    }
    await mkdir(configDir(), { recursive: true, mode: 0o700 });
    const log = join(configDir(), 'gui.log');
    await writeFile(log, '', { mode: 0o600 });
    process.stderr.write = ((text: string | Uint8Array) => (appendFileSync(log, text), true)) as typeof process.stderr.write;
    process.stdout.write = (() => true) as typeof process.stdout.write;
    iconLog = log;
    return false;
}
let iconLog: string | undefined;

const FIRST_START = `
  You can chat with Lumo in a separate window using your mouse and keyboard.
  What Lumo creates appears beside your messages.
  The kitten icon opens that window. You won't need this terminal.
  Your plan and Lumo's permissions stay the same.
  lumo-cli asks only once. Type n to stay here. You can add the icon later.
`;
const ICON_WHERE: Partial<Record<NodeJS.Platform, string>> = {
    darwin: 'Find the icon in your Applications folder (~/Applications) or use Spotlight.',
    win32: 'Look for the kitten icon in the Start menu.',
};

async function makeIcon(): Promise<void> {
    try {
        await setWindow(true);
        process.stdout.write(`${ICON_WHERE[process.platform] ?? 'Look for the kitten icon in your applications menu.'}\n`);
    } catch (error) {
        process.stdout.write(yellow(`Could not add the icon (${(error as Error).message}). To try again, run lumo-cli gui and open View.\n`));
    }
}

/** The question of the first start. */
async function wantsWindow(): Promise<boolean> {
    process.stdout.write(`${FIRST_START}\n`);
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    const a = await new Promise<string>((r) => {
        rl.once('close', () => r(''));
        rl.question(`${yellow('?')} Add the kitten icon to your apps and open the window now? [y/N] `, r);
    });
    rl.close();
    if (!/^\s*(y|yes|s|si|sì)\s*$/i.test(a)) {
        process.stdout.write('To add the icon later, run lumo-cli gui and open View.\n');
        return false;
    }
    await makeIcon();
    return true;
}

/** Numbered-menu UI for Lumo's multiple-choice questions, on top of any line reader. */
function terminalAskUser(readLine: (q: string) => Promise<string>): AskUser {
    return async (questions) => {
        const out: QuestionAnswer[] = [];
        for (const [i, q] of questions.entries()) {
            const head = questions.length > 1 ? dim(`(${i + 1}/${questions.length}) `) : '';
            process.stdout.write(`\n${yellow('?')} ${head}${bold(q.title)}\n`);
            q.options.forEach((o, n) => {
                process.stdout.write(`  ${cyan(String(n + 1))}. ${o.label}${o.description ? dim(` — ${o.description}`) : ''}\n`);
            });
            const how = [
                q.allowMultiple ? 'numbers separated by commas' : 'a number',
                q.allowCustomAnswer ? 'or type your answer' : '',
                'Enter to skip',
            ].filter(Boolean);
            const reply = await readLine(`${dim(how.join(', '))} ${cyan('›')} `);
            const answer = interpretReply(q, reply);
            if (!answer.skipped) process.stdout.write(dim(`  → ${answer.answers.join(', ')}\n`));
            out.push(answer);
        }
        process.stdout.write('\n');
        return out;
    };
}

function lineReader(): (q: string) => Promise<string> {
    return (q) =>
        new Promise((resolve) => {
            const rl = createInterface({ input: process.stdin, output: process.stdout });
            rl.question(q, (a) => {
                rl.close();
                resolve(a);
            });
        });
}

/** The diff of a file change, colored, for the approval prompt. */
function printChange(req: ApprovalRequest): void {
    if (!req.change) return;
    const lines = unifiedDiff(req.change.before, req.change.after).map(showHiddenText);
    process.stdout.write(
        `${lines
            .map((l) => (l.startsWith('@@') ? cyan(l) : l.startsWith('+') ? green(l) : l.startsWith('-') ? red(l) : dim(l)))
            .map((l) => `  ${l}`)
            .join('\n')}\n`
    );
}

/** The tool line is already on the screen: under it, the whole command when that line was cut, then the diff of a file change. */
function printApproval(req: ApprovalRequest): void {
    const detail = approvalDetail(req, approvalLook());
    if (detail.length) process.stdout.write(`${detail.join('\n')}\n`);
    printChange(req);
}

const approvalLook = (): ApprovalLook => ({ cols: process.stdout.columns || 80, pretty: prettyOutput() });

function ttyApprover(): (req: ApprovalRequest) => Promise<boolean> {
    return (req) =>
        new Promise((resolve) => {
            const rl = createInterface({ input: process.stdin, output: process.stdout });
            printApproval(req);
            rl.question(approvalQuestion(req, false, approvalLook()), (a) => {
                rl.close();
                resolve(/^y(es)?$/i.test(a.trim()));
            });
        });
}

/** NDJSON mode for hosts like Reasonance (claude-stream-json dialect). */
async function runStreamJson(opts: Options, firstPrompt: string | undefined): Promise<void> {
    const write = ndjsonWriter();
    const agent = await makeAgent(opts);
    const windows = await windowsOnce(await LumoApi.fromStoredSession());
    const emitter = new StreamJsonEmitter(write, opts.sessionId, opts.contextWindow ?? windows.get(servedModel(opts.model)));
    emitter.init({
        model: opts.model,
        cwd: opts.cwd,
        tools: [...ALL_TOOLS, ...(mcpHub?.tools ?? [])].map((t) => t.definition.function.name),
        permissionMode: opts.mode === 'yolo' ? 'bypassPermissions' : opts.mode === 'auto-edit' ? 'acceptEdits' : opts.mode === 'plan' ? 'plan' : 'default',
    });

    let current: AbortController | undefined;
    const queue: { text: string; images: TurnImage[] }[] = [];
    let running = false;
    let stdinClosed = opts.inputFormat !== 'stream-json';

    const pump = async (): Promise<void> => {
        if (running) return;
        running = true;
        while (queue.length) {
            const next = queue.shift()!;
            current = new AbortController();
            const signal = current.signal;
            await withProgressSaves(
                agent,
                () => saveTurns(opts.sessionId, opts.cwd, agent.turns),
                () => agent.run(next.text, (e: AgentEvent) => emitter.handle(e), signal, next.images.length ? next.images : undefined),
                saveFailed
            );
            current = undefined;
            await saveTurns(opts.sessionId, opts.cwd, agent.turns);
        }
        running = false;
        if (stdinClosed) process.exit(0);
    };

    if (firstPrompt) queue.push(await attachMentions(firstPrompt, opts.cwd));

    let pending: Promise<void> = Promise.resolve();
    if (opts.inputFormat === 'stream-json') {
        const rl = createInterface({ input: process.stdin });
        rl.on('line', (line) => {
            const s = line.trim();
            if (!s.startsWith('{')) return;
            let msg: any;
            try {
                msg = JSON.parse(s);
            } catch {
                return;
            }
            if (msg.type === 'user') {
                // Text, images and PDFs (Claude's content blocks); kept in arrival order.
                const ready = attachBlocks(msg.message?.content);
                pending = pending.then(async () => {
                    queue.push(await ready);
                    void pump();
                });
            } else if (msg.type === 'control_request') {
                const sub = msg.request?.subtype;
                if (sub === 'interrupt') {
                    current?.abort();
                    write({ type: 'control_response', response: { subtype: 'success', request_id: msg.request_id } });
                } else if (sub === 'set_model') {
                    const m = String(msg.request?.model ?? '');
                    if ((MODELS as readonly string[]).includes(m) || m === 'default') {
                        agent.setModel(m === 'default' ? 'lumo-max' : (m as ModelChoice));
                        write({ type: 'control_response', response: { subtype: 'success', request_id: msg.request_id } });
                    } else {
                        write({
                            type: 'control_response',
                            response: { subtype: 'error', request_id: msg.request_id, error: `Model '${m}' not found` },
                        });
                    }
                } else {
                    write({
                        type: 'control_response',
                        response: { subtype: 'error', request_id: msg.request_id, error: `unsupported control request ${sub}` },
                    });
                }
            }
        });
        rl.on('close', () => {
            stdinClosed = true;
            void pending.then(() => {
                if (!running && queue.length === 0) process.exit(0);
            });
        });
    }
    await pump();
}

function formatSession(s: { id: string; updatedAt: string; title: string; prompts: number; cwd: string }): string {
    return `${s.id}  ${dim(s.updatedAt.slice(0, 16).replace('T', ' '))}  ${bold(s.title)} ${dim(`(${s.prompts} prompts, ${s.cwd})`)}`;
}

const IMAGE_TYPES = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);

function formatMcpStatus(status: McpServerStatus[]): string {
    if (!status.length) return `no MCP servers (add one with: lumo-cli mcp add <name> <command> [args...], or --mcp-config)`;
    return status
        .map((st) =>
            st.ok
                ? `${green('●')} ${bold(st.name)} ${dim(`${st.tools.length} tools`)}\n  ${dim(st.tools.join(', '))}`
                : `${red('●')} ${bold(st.name)} ${red(st.error ?? 'failed')}`
        )
        .join('\n');
}

/** For the system prompt: what this session loaded, so Lumo can name its plugins and MCP servers when asked. */
function loadedNote(plugins: Plugin[], mcp: McpServerStatus[]): string {
    const ok = mcp.filter((s) => s.ok);
    const bits = [
        plugins.length ? `plugins: ${plugins.map((p) => p.name).join(', ')}` : '',
        ok.length ? `MCP servers: ${ok.map((s) => `${s.name} (${s.tools.length} tools, named mcp__${s.name}__*)`).join(', ')}` : '',
    ].filter(Boolean);
    return bits.length ? `Loaded in this session: ${bits.join('; ')}.` : '';
}

/** `lumo-cli plugin ...`: plugins installed in lumo-cli itself (src/agent/plugin-store.ts). */
async function cmdPlugin(rest: string[], cwd: string): Promise<void> {
    const [sub = 'list', ...args] = rest;
    const need = (what: string) => {
        if (!args.length) fail(`usage: lumo-cli plugin ${sub} ${what}`);
    };
    if (sub === 'add' || sub === 'install') {
        need('<owner/repo | git URL | folder | name@marketplace>');
        for (const a of args) {
            const { name, plugin } = await addPlugin(a, cwd);
            process.stdout.write(`${green('Installed')} ${bold(name)}${plugin.version ? ` ${plugin.version}` : ''}${plugin.description ? dim(` — ${plugin.description}`) : ''}\n`);
        }
        process.stdout.write(dim('Active from the next session; /plugins, /skills, /agents and /mcp show what it brings.\n'));
        return;
    }
    if (sub === 'remove' || sub === 'uninstall') {
        need('<name...>');
        for (const a of args) process.stdout.write((await removePlugin(a)) ? `removed ${a}\n` : `no installed plugin "${a}"\n`);
        return;
    }
    if (sub === 'enable' || sub === 'disable') {
        need('<name...>');
        for (const a of args) process.stdout.write((await setPluginEnabled(a, sub === 'enable')) ? `${sub}d ${a}\n` : `no installed plugin "${a}"\n`);
        return;
    }
    if (sub === 'update') {
        const done = await updatePlugins(args);
        process.stdout.write(done.length ? `updated: ${done.join(', ')}\n` : 'nothing to update (folders are read in place)\n');
        return;
    }
    if (sub === 'marketplace') {
        const [op = 'list', ...margs] = args;
        if (op === 'add') {
            if (!margs[0]) fail('usage: lumo-cli plugin marketplace add <owner/repo | git URL | folder>');
            const m = await addMarketplace(margs[0], cwd);
            process.stdout.write(`${green('Added')} marketplace ${bold(m.name)}: ${m.plugins.join(', ') || 'no plugins'}\n${dim(`Install one with: lumo-cli plugin add <name>@${m.name}`)}\n`);
        } else if (op === 'remove') {
            if (!margs[0]) fail('usage: lumo-cli plugin marketplace remove <name>');
            process.stdout.write((await removeMarketplace(margs[0])) ? `removed marketplace ${margs[0]}\n` : `no marketplace "${margs[0]}"\n`);
        } else {
            const ms = await listMarketplaces();
            process.stdout.write(
                ms.length
                    ? `${ms
                          .map((m) => `${bold(m.name)} ${dim(m.source)}\n${m.plugins.map((p) => `  ${p.installed ? green('●') : dim('○')} ${p.name}${p.description ? dim(` — ${p.description.slice(0, 100)}`) : ''}`).join('\n')}`)
                          .join('\n')}\n`
                    : 'no marketplaces (lumo-cli plugin marketplace add <owner/repo | folder>)\n'
            );
        }
        return;
    }
    if (sub !== 'list') fail(`unknown: lumo-cli plugin ${sub} (add, list, remove, update, enable, disable, marketplace)`);
    const state = await readState();
    const rows = Object.entries(state.plugins);
    process.stdout.write(
        rows.length
            ? `${rows.map(([n, e]) => `${e.enabled ? green('●') : dim('○')} ${bold(n)} ${dim(e.marketplace ? `${n}@${e.marketplace}` : e.source)}`).join('\n')}\n`
            : 'no plugins installed (lumo-cli plugin add <owner/repo | folder | name@marketplace>)\n'
    );
}

/** Interactive REPL. */
async function runInteractive(opts: Options, initialPrompt: string | undefined): Promise<void> {
    if (opts.pluginAutoUpdate !== false && process.stdout.isTTY && process.stdin.isTTY) {
        const r = await autoUpdatePlugins().catch(() => undefined);
        if (r?.updated.length) process.stdout.write(dim(`plugins updated: ${r.updated.join(', ')}\n`));
        if (r?.failed.length) process.stdout.write(dim(`plugins not updated (tried again tomorrow; lumo-cli plugin update shows why): ${r.failed.join(', ')}\n`));
    }
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    // Lines typed before a prompt is shown (at startup, while Lumo works) wait for the next main prompt
    // instead of being lost. Questions (approvals, ask_user) take only a line typed after they appear.
    const typedAhead: string[] = [];
    let waiting: { resolve: (l: string) => void; reject: (e: Error) => void } | undefined;
    let closed = false;
    /** Set while a turn runs: a line typed then steers it (returns true when taken). */
    let steerLine: ((l: string) => boolean) | undefined;
    const pastes = new Pastes();
    let pasting: { before: string; lines: string[] } | undefined;
    rl.on('line', (l) => {
        if (pasting) {
            pasting.lines.push(l); // a newline inside a paste does not send it
            return;
        }
        const w = waiting;
        waiting = undefined;
        if (w) w.resolve(l);
        else if (!steerLine?.(l)) typedAhead.push(l);
    });
    const tty = process.stdout.isTTY && process.stdin.isTTY;
    if (tty) {
        process.stdout.write('\x1b[?2004h'); // bracketed paste: the terminal marks what is pasted
        process.on('exit', () => process.stdout.write('\x1b[?2004l'));
    }
    const replaceLine = (text: string) => {
        rl.write(null, { ctrl: true, name: 'e' });
        rl.write(null, { ctrl: true, name: 'u' });
        rl.write(text);
    };
    process.stdin.on('keypress', (_s: string, key: { name?: string } | undefined) => {
        if (key?.name === 'paste-start') pasting = { before: rl.line, lines: [] };
        else if (key?.name === 'paste-end' && pasting) {
            const p = pasting;
            pasting = undefined;
            const whole = p.lines.length ? `${p.lines.join('\n')}\n${rl.line}` : rl.line;
            const text = whole.startsWith(p.before) ? whole.slice(p.before.length) : whole;
            const folded = pastes.fold(text);
            if (!folded && !p.lines.length) return;
            // Clear what the terminal echoed of the paste, then show the line with the placeholder.
            if (p.lines.length) process.stdout.write(`\x1b[${p.lines.length}F\x1b[J`);
            replaceLine(`${p.before}${folded ?? text.replace(/\n/g, ' ')}`);
        }
    });
    rl.on('close', () => {
        closed = true;
        waiting?.reject(new Error('closed'));
        waiting = undefined;
    });
    const readLine = (q: string, fresh: boolean) => {
        if (closed) return Promise.reject(new Error('closed'));
        if (!fresh && typedAhead.length) {
            const l = typedAhead.shift()!;
            process.stdout.write(`${q}${l}\n`);
            return Promise.resolve(l);
        }
        rl.setPrompt(q);
        rl.prompt();
        return new Promise<string>((resolve, reject) => (waiting = { resolve, reject }));
    };
    const ask = (q: string) => readLine(q, true);
    const nextPrompt = (q: string) => readLine(q, false);
    const allowances = new Allowances(opts.cwd);
    const agent = await makeAgent(opts, async (req) => {
        if (allowances.covers(req)) return true;
        frame.suspend();
        printApproval(req);
        const a = (await ask(approvalQuestion(req, !req.reason, approvalLook()))).trim().toLowerCase();
        frame.resume();
        const said = { y: 'y', yes: 'y', a: 'a', always: 'a', f: 'f', s: 's' }[a] as ApprovalAnswer | undefined;
        const r = await allowances.answer(req, said ?? 'n');
        if (r.untrusted) process.stdout.write(dim('(the folder is not trusted: the saved rule applies from the next session only after lumo-cli trust)\n'));
        if (r.rule) process.stdout.write(dim(`saved "${r.rule}" in ${r.file}\n`));
        return r.ok;
    }, terminalAskUser(ask), async (need) => /^y(es)?$/i.test((await ask(trustQuestion(need, opts.cwd))).trim()));
    // No step limit: when a guard trips (quota low, Lumo going round in circles) the person decides.
    agent.setConfirmContinue(async (why) => {
        frame.suspend();
        const a = (await ask(`${yellow(why)}\nKeep going? [y/N] `)).trim();
        frame.resume();
        return /^y(es)?$/i.test(a);
    });
    // While a turn runs, the model's output is printed above the live input line (so you can type your
    // next message as the reply streams); whole lines are buffered and handed to the frame one at a time.
    let outBuf = '';
    const liveWrite = (s: string) => {
        if (!frame.enabled || !frame.working) {
            process.stdout.write(s);
            return;
        }
        outBuf += s;
        let i;
        while ((i = outBuf.indexOf('\n')) >= 0) {
            frame.printAbove(outBuf.slice(0, i + 1));
            outBuf = outBuf.slice(i + 1);
        }
    };
    const flushLive = () => {
        if (!outBuf) return;
        const residual = outBuf;
        outBuf = '';
        // Above the live input while it is up; otherwise (the turn is being torn down) as plain output.
        if (frame.live) frame.printAbove(residual);
        else process.stdout.write(residual.endsWith('\n') ? residual : `${residual}\n`);
    };
    const liveSink = {
        write: (s: unknown) => (liveWrite(String(s)), true),
        get columns() {
            return process.stdout.columns;
        },
        get rows() {
            return process.stdout.rows;
        },
        isTTY: process.stdout.isTTY,
    } as unknown as NodeJS.WritableStream;
    const renderer = new TextRenderer(liveSink);
    renderer.separateFromPrompt = true;
    let lastUsage: StreamUsage | undefined;
    let remaining: StatusState['remaining'];
    // On the plan until its quota runs out and the user moves the session to the API key (see fallBackToKey).
    const onApiKey = () => !activeProvider() && !agent.onPlan;
    // API credits: spent by this session (counted at every step) and, with the account session, the
    // balance or the month's spending, read again after each turn made with the key.
    let ledger: { balance?: number; month?: number } = {};
    const refreshLedger = () => {
        if (!onApiKey()) return;
        void LumoApi.accountSession()
            .then(fetchCreditsView)
            .then((v) => {
                ledger = v;
                frame.schedule();
            })
            .catch(() => undefined);
    };
    const status = (): StatusState => ({
        model: activeProvider()?.model ?? agent.model,
        ...(activeProvider() ? { provider: activeProvider()!.name } : {}),
        served: servedModel(agent.model),
        thinking: agent.reasoning,
        mode: agent.mode,
        contextShare: contextShare(lastUsage, renderer.contextWindow),
        contextWindow: renderer.contextWindow,
        remaining,
        apiKey: onApiKey(),
        ...(onApiKey() ? { credits: { session: spending.total, ...ledger } } : {}),
    });
    const frame = new PromptFrame(rl, status);
    spending.onChange(() => frame.schedule());
    if (frame.enabled) {
        // The footer (status line + working indicator) is drawn by the frame, below the live input; the
        // renderer only forwards the current tool label to it through this shim.
        renderer.spinner = { set: (l: string) => frame.setActivity(l), clear: () => undefined, idle: true };
        renderer.statusLine = true;
    }
    const promptText = () => (frame.enabled ? `${violet('›')} ` : `${dim(agent.mode)} ${cyan('›')} `);
    /** A one-off note: above the live input during a turn, or inline otherwise. */
    const note = (s: string) => (frame.enabled && frame.working ? frame.printAbove(s) : void process.stdout.write(s));

    // Shift+Tab cycles the permission mode, as in Lumo Code and Claude Code.
    process.stdin.on('keypress', (_s: string, key: { name?: string; shift?: boolean } | undefined) => {
        if (key?.name !== 'tab' || !key.shift) return;
        const i = PERMISSION_MODES.indexOf(agent.mode);
        agent.setMode(PERMISSION_MODES[(i + 1) % PERMISSION_MODES.length]!);
        rl.setPrompt(promptText());
        rl.prompt(true);
        frame.schedule();
    });

    process.stdout.write(
        frame.enabled
            ? `\n${banner({ version: CLI_VERSION, model: agent.model, mode: agent.mode, cwd: opts.cwd, home: homedir() }, process.stdout.columns || 80)}\n`
            : `${bold('lumo-cli')} ${dim(CLI_VERSION)} · model ${cyan(agent.model)} · mode ${cyan(agent.mode)} · ${dim(opts.cwd)}\n` +
                  dim('Type /help for commands, Esc or Ctrl+C to stop a reply, Ctrl+D to quit. While Lumo works, Enter steers it, Alt+Enter queues.\n')
    );
    // Quota for the status line, without waiting for it.
    LumoApi.fromStoredSession()
        .then(async (api) => {
            if (api.mode === 'provider') {
                const p = activeProvider()!;
                process.stdout.write(
                    yellow(`Using ${p.name} (${p.model ?? 'no model set'}) at ${new URL(p.base_url).host}: not Lumo. `) +
                        dim("Messages go to that service as plain JSON; Lumo's quota, web search, images and jobs are off.\n")
                );
            } else if (api.mode === 'api-key') {
                process.stdout.write(yellow('Using an API key: turns are billed in API credits, not your plan.\n'));
                refreshLedger();
            } else remaining = (await fetchLimits(api)) as StatusState['remaining'];
            frame.schedule();
        })
        .catch(() => undefined);

    let current: AbortController | undefined;
    // Abort the reply; the "[stopped]" marker is printed by the turn once streaming has actually ended
    // (below), so it lands after the last streamed line instead of in the middle of it.
    const stop = () => current?.abort();
    rl.on('SIGINT', () => {
        if (current) stop();
        else rl.close();
    });
    const where = basename(opts.cwd) || opts.cwd;
    const setTitle = (text: string) => {
        if (tty && opts.terminalTitle !== false) process.stdout.write(`\x1b]0;${text.replace(/[\x00-\x1f\x7f]/g, '')}\x07`);
    };
    setTitle(`lumo-cli · ${where}`);
    if (opts.updateCheck !== false && tty) {
        void installKind()
            .then(updateNotice)
            .then((notice) => notice && process.stdout.write(dim(`${notice}\n`)))
            .catch(() => undefined);
    }
    process.on('exit', () => setTitle(''));
    let clipboardBusy = false;
    process.stdin.on('keypress', (_s: string, key: { name?: string; ctrl?: boolean; meta?: boolean } | undefined) => {
        // Esc stops the reply, like Ctrl+C (not while a question waits for an answer).
        if (key?.name === 'escape' && current && !waiting) {
            stop();
            return;
        }
        // Alt+Enter while Lumo works: queue the line for after the turn instead of steering.
        if (key?.name === 'return' && key.meta) {
            const text = rl.line;
            if (!text.trim()) return;
            replaceLine('');
            if (current && !waiting) {
                typedAhead.push(text);
                note(dim(`↳ queued for after this reply: ${text.slice(0, 60)}\n`));
            } else rl.write('\r');
            return;
        }
        // Ctrl+V: an image from the clipboard goes with the next message.
        if (key?.name === 'v' && key.ctrl && !clipboardBusy) {
            clipboardBusy = true;
            void clipboardImage()
                .then((data) => {
                    if (data) {
                        pendingImages.push({ id: randomUUID(), data });
                        process.stdout.write(dim(`\n[image ${pendingImages.length} from the clipboard: sent with your next message]\n`));
                    } else process.stdout.write(dim(`\n[no image in the clipboard; to paste text use your terminal's paste (Ctrl+Shift+V)]\n`));
                    rl.prompt(true);
                })
                .finally(() => (clipboardBusy = false));
        }
    });

    let titled = Boolean(opts.name) || Boolean((await loadSavedSession(opts.sessionId))?.title);
    let pendingName = opts.name;
    let titling: Promise<unknown> = Promise.resolve();
    let pendingContext = '';
    let pendingImages: TurnImage[] = [];
    const windows = await windowsOnce(await LumoApi.fromStoredSession());
    const syncWindow = () => (renderer.contextWindow = opts.contextWindow ?? windows.get(servedModel(agent.model)));
    syncWindow();
    let lastShare: number | undefined;
    const save = async () => {
        await saveTurns(opts.sessionId, opts.cwd, agent.turns, pendingName);
        pendingName = undefined;
    };
    const turn = async (prompt: string) => {
        current = new AbortController();
        const room = await makeRoomBefore(agent, {
            limit: compactLimit(opts.compactAt, renderer.contextWindow),
            usedTokens: usedTokens(lastUsage),
            window: renderer.contextWindow,
            signal: current.signal,
            save,
            say: (text, failed) => void process.stdout.write(`${failed ? red(text) : dim(text)}\n`),
        });
        if (room) {
            lastShare = undefined;
            lastUsage = undefined;
        }
        const attached = await attachMentions(prompt, opts.cwd);
        for (const note of attached.notes) process.stdout.write(dim(`${note}\n`));
        const said = pastes.expand(attached.text);
        const full = pendingContext ? `${pendingContext}\n\n${said}` : said;
        const images = [...pendingImages, ...attached.images];
        pendingContext = '';
        pendingImages = [];
        // Keep an editable input line at the bottom through the turn: output streams above it, the
        // status line and working indicator sit below, and what you type is queued or steers the reply.
        frame.show();
        rl.setPrompt(promptText());
        rl.prompt();
        frame.startActivity('thinking');
        const started = Date.now();
        setTitle(`◇ lumo-cli · ${where}: working`);
        steerLine = (l) => {
            if (!l.trim()) return true;
            if (l.trim().startsWith('/') || l.trim().startsWith('!')) return false; // commands wait for the prompt
            agent.steer(pastes.expand(l));
            note(dim(`↳ Lumo will read this at its next step (Alt+Enter queues it instead)\n`));
            return true;
        };
        try {
            const signal = current.signal;
            await withProgressSaves(
                agent,
                save,
                () =>
                    agent.run(
                        full,
                        (e) => {
                            if (e.type === 'turn_end') {
                                lastShare = contextShare(e.usage, renderer.contextWindow);
                                if (e.usage) lastUsage = e.usage;
                                if (e.usage?.remaining_limits && !onApiKey()) remaining = { ...remaining, ...e.usage.remaining_limits };
                                frame.stopActivity();
                            }
                            renderer.handle(e);
                        },
                        signal,
                        images
                    ),
                saveFailed
            );
        } finally {
            if (current?.signal.aborted) {
                // Stop interrupts mid-line: take down the live input and footer first, then print what
                // had already arrived and the marker, so nothing is left straddling the input row.
                frame.finishTurn();
                flushLive();
                process.stdout.write(dim('[stopped]\n'));
            } else {
                flushLive();
                frame.finishTurn();
            }
            steerLine = undefined;
        }
        current = undefined;
        refreshLedger();
        setTitle(`lumo-cli · ${where}`);
        if (opts.bell !== false && tty && Date.now() - started >= 10_000) process.stdout.write('\x07');
        // Messages typed too late for this turn become the next prompt.
        const late = agent.takeSteering();
        if (late.length) {
            typedAhead.unshift(late.join('\n\n'));
            process.stdout.write(dim(`↳ your message arrived after the reply ended: it is sent now\n`));
        }
        await save();
        if (opts.titles && !titled && agent.userPrompts().length >= 1) {
            titled = true;
            // In the background: one Lite message; the REPL does not wait for it.
            titling = agent.title().then(
                (title) => (title ? saveTurns(opts.sessionId, opts.cwd, agent.turns, title) : undefined),
                () => undefined
            );
        }
    };

    if (initialPrompt) await turn(initialPrompt);

    let toWindow = false;
    repl: for (;;) {
        let line: string;
        try {
            process.stdout.write(frame.top());
            const asked = nextPrompt(promptText());
            frame.show();
            line = await asked;
            frame.hide();
        } catch {
            frame.hide();
            break;
        }
        const input = line.trim();
        if (!input) continue;
        if (input.startsWith('!')) {
            const command = input.slice(1).trim();
            if (!command) continue;
            const res = await shellTool.run({ command }, { cwd: opts.cwd });
            process.stdout.write(`${res.content}\n`);
            pendingContext += `${pendingContext ? '\n\n' : ''}I ran \`${command}\` myself in the terminal. Output:\n${res.content.slice(0, 8000)}`;
            process.stdout.write(dim('(output will be sent with your next message)\n'));
            continue;
        }
        if (input.startsWith('/')) {
            const [cmd, ...rest] = input.slice(1).split(/\s+/);
            const arg = rest.join(' ');
            switch (cmd) {
                case 'exit':
                case 'quit':
                    break repl;
                case 'gui': {
                    const why = noWindowReason();
                    if (why) {
                        process.stdout.write(yellow(`the window cannot open here: ${why}\n`));
                        break;
                    }
                    await save();
                    toWindow = true;
                    break repl;
                }
                case 'help':
                    process.stdout.write(HELP);
                    break;
                case 'model':
                    if ((MODELS as readonly string[]).includes(arg)) {
                        agent.setModel(arg as ModelChoice);
                        syncWindow();
                        process.stdout.write(`model: ${arg}\n`);
                    } else process.stdout.write(`models: ${MODELS.join(', ')} (current: ${agent.model})\n`);
                    break;
                case 'mode':
                    if (parseMode(arg)) {
                        agent.setMode(parseMode(arg)!);
                        process.stdout.write(`mode: ${agent.mode}\n`);
                    } else process.stdout.write(`modes: ${PERMISSION_MODES.join(', ')} (current: ${agent.mode}; Shift+Tab cycles)\n`);
                    break;
                case 'thinking':
                    opts.thinking = !agent.reasoning;
                    agent.setReasoning(opts.thinking);
                    process.stdout.write(`thinking: ${opts.thinking ? 'on' : 'off'}\n`);
                    break;
                case 'effort': {
                    const effort = parseEffort(arg.trim());
                    if (effort) setEffort(effort);
                    process.stdout.write(
                        arg.trim() && !effort
                            ? `unknown effort "${arg.trim()}": ${REASONING_EFFORTS.join(', ')}\n`
                            : `effort: ${reasoningEffort()}${effort ? '' : ` (${REASONING_EFFORTS.join(', ')})`}${agent.reasoning ? '' : '; thinking is off, so it has no effect'}\n`
                    );
                    break;
                }
                case 'limits':
                    try {
                        process.stdout.write(`${JSON.stringify(await fetchLimits(await LumoApi.fromStoredSession()))}\n`);
                    } catch (error) {
                        process.stdout.write(red(`${(error as Error).message}\n`));
                    }
                    break;
                case 'compact': {
                    process.stdout.write(dim('summarizing… (uses one message)\n'));
                    try {
                        const before = agent.turns.length;
                        current = new AbortController();
                        const summary = await agent.compact(arg, current.signal, { trigger: 'manual' });
                        lastShare = undefined;
                        lastUsage = undefined;
                        await save();
                        process.stdout.write(summary ? `${dim(`compacted ${before} turns into a summary:`)}\n${summary}\n` : 'nothing to compact\n');
                    } catch (error) {
                        process.stdout.write(red(`compact failed: ${(error as Error).message}\n`));
                    } finally {
                        current = undefined;
                    }
                    break;
                }
                case 'rewind': {
                    const removed = agent.rewind(Number(arg) || 1);
                    await save();
                    process.stdout.write(
                        removed.length ? `removed ${removed.length} exchange(s), from: ${dim(removed[0]!.slice(0, 80))}\n` : 'nothing to rewind\n'
                    );
                    break;
                }
                case 'fork': {
                    const old = opts.sessionId;
                    opts.sessionId = randomUUID();
                    await saveTurns(opts.sessionId, opts.cwd, agent.turns, arg || undefined);
                    process.stdout.write(`forked: now in ${cyan(opts.sessionId)} ${dim(`(original kept: ${old})`)}\n`);
                    break;
                }
                case 'export': {
                    await save();
                    const saved = await loadSavedSession(opts.sessionId);
                    const text = saved ? sessionMarkdown(saved) : '';
                    if (!text) {
                        process.stdout.write(isEphemeral() ? 'nothing to export with --no-save\n' : 'nothing to export yet\n');
                        break;
                    }
                    const file = resolvePath(opts.cwd, arg || `lumo-session-${opts.sessionId.slice(0, 8)}.md`);
                    await writeFile(file, text);
                    process.stdout.write(`exported to ${file}\n`);
                    break;
                }
                case 'sessions': {
                    const list = await listSessions(15);
                    process.stdout.write(list.length ? `${list.map(formatSession).join('\n')}\n${dim('resume with: lumo-cli -r <id>')}\n` : 'no saved sessions\n');
                    break;
                }
                case 'rename':
                    if (!arg) {
                        process.stdout.write('usage: /rename <title>\n');
                        break;
                    }
                    await save();
                    await renameSession(opts.sessionId, arg);
                    process.stdout.write(`renamed: ${arg}\n`);
                    break;
                case 'remember':
                    if (!arg) {
                        process.stdout.write('usage: /remember <note>\n');
                        break;
                    }
                    process.stdout.write(`noted in ${await remember(opts.cwd, arg)}\n`);
                    break;
                case 'memory': {
                    const files = memoryFiles(opts.cwd);
                    for (const f of files) {
                        const text = await readFile(f.path, 'utf8').catch(() => '');
                        process.stdout.write(`${bold(f.scope)} ${dim(f.path)}\n${text.trim() || dim('(empty)')}\n\n`);
                    }
                    if (!files.length) process.stdout.write(dim(`no notes files (LUMO.md, CLAUDE.md, AGENTS.md); /init writes a first LUMO.md, /remember adds a line\n\n`));
                    const facts = memoryFacts(opts.cwd);
                    process.stdout.write(
                        `${bold("Lumo's memory")} ${dim(memoryDir(opts.cwd))}\n${
                            facts.length ? facts.map((f) => `${dim(`[${f.type}]`)} ${bold(f.name)} ${f.body.split('\n')[0]!.slice(0, 160)}`).join('\n') : dim('(empty: Lumo saves facts here as it learns them)')
                        }\n`
                    );
                    break;
                }
                case 'terse':
                    agent.setTerse(arg ? arg === 'on' : !agent.terse);
                    process.stdout.write(`terse: ${agent.terse ? 'on' : 'off'}\n`);
                    break;
                case 'feedback': {
                    const [vote, ...words] = rest;
                    const positive = vote === 'up' || vote === '+';
                    if (!positive && vote !== 'down' && vote !== '-') {
                        process.stdout.write(`usage: /feedback up [comment] | /feedback down [${Object.keys(FEEDBACK_CATEGORIES).join('|')}] [comment]\n`);
                        break;
                    }
                    const category = !positive && words[0] && words[0] in FEEDBACK_CATEGORIES ? (words.shift() as FeedbackCategory) : undefined;
                    const last = agent.lastExchange();
                    if (!last) {
                        process.stdout.write('no answer to rate yet\n');
                        break;
                    }
                    const share = /^y(es)?$/i.test(
                        (await ask(`Send Proton your last prompt and Lumo's answer with the vote, to help them? ${dim('(otherwise only the vote and your comment)')} [y/N]: `)).trim()
                    );
                    try {
                        await sendFeedback(await LumoApi.fromStoredSession(), {
                            positive,
                            ...(category ? { category } : {}),
                            ...(words.length ? { comment: words.join(' ') } : {}),
                            requestedModel: agent.model,
                            ...(last.tools.length ? { toolsUsed: last.tools } : {}),
                            ...(share ? { share: { prompt: last.prompt, answer: last.answer } } : {}),
                        });
                        process.stdout.write(`${green('Thanks')}: feedback sent${share ? ' with the prompt and the answer' : ''}.\n`);
                    } catch (error) {
                        process.stdout.write(red(`${(error as Error).message}\n`));
                    }
                    break;
                }
                case 'sign': {
                    const on = arg ? arg === 'on' : !agent.sign;
                    agent.setSign(on ? (opts.sign ?? DEFAULT_SIGNATURE) : undefined);
                    process.stdout.write(
                        on
                            ? `sign: on, Lumo's commits end with "${agent.sign}" (for this session; "sign": true in settings.json to keep it)\n`
                            : 'sign: off\n'
                    );
                    break;
                }
                case 'image': {
                    const path = resolvePath(opts.cwd, arg);
                    if (!arg || !IMAGE_TYPES.has(extname(path).toLowerCase())) {
                        process.stdout.write('usage: /image <file.png|jpg|webp|gif>\n');
                        break;
                    }
                    try {
                        const data = await readFile(path);
                        pendingImages.push({ id: randomUUID(), data: data.toString('base64') });
                        process.stdout.write(`attached ${arg} ${dim('(sent with your next message)')}\n`);
                    } catch (error) {
                        process.stdout.write(red(`${(error as Error).message}\n`));
                    }
                    break;
                }
                case 'undo': {
                    try {
                        const undone = await agent.undo();
                        process.stdout.write(
                            undone ? `${undone.removed ? 'removed' : 'restored'} ${undone.path}\n` : 'no changes by Lumo to undo in this session\n'
                        );
                    } catch (error) {
                        process.stdout.write(red(`undo failed: ${(error as Error).message}\n`));
                    }
                    break;
                }
                case 'plugins':
                    process.stdout.write(
                        loadedPlugins.length
                            ? `${loadedPlugins.map((p) => `${bold(p.name)} ${dim(`${p.version ?? ''} ${p.root}`)}\n  ${dim(p.source)}`).join('\n')}\n`
                            : 'no plugins (use --plugin-dir <dir> or --claude-plugins)\n'
                    );
                    break;
                case 'agents': {
                    const settings = await readSettings(opts.cwd);
                    const table = Object.assign(
                        {},
                        DEFAULT_AGENT_MODELS,
                        ...loadedPlugins.map(pluginAgentModels),
                        ...settings.map((x) => (x.data.agentModels as AgentModelTable | undefined) ?? {})
                    ) as AgentModelTable;
                    const defs = loadedAgents;
                    process.stdout.write(
                        defs.length
                            ? `${defs
                                  .map((d) => {
                                      const r = routeModel(d, table, { model: agent.model, reasoning: opts.thinking });
                                      return `${bold(d.name)} ${dim(`${d.model ?? 'inherit'} → ${r.model} (${r.via})`)}\n  ${d.description.slice(0, 160)}`;
                                  })
                                  .join('\n')}\n`
                            : `no sub-agents; add <name>.md files to ${agentDirs(opts.cwd).join(' or ')}\n`
                    );
                    break;
                }
                case 'mcp':
                    process.stdout.write(`${formatMcpStatus(mcpHub?.status ?? [])}\n`);
                    break;
                case 'skills': {
                    const list = loadedSkills;
                    process.stdout.write(
                        list.length
                            ? `${list.map((k) => `${bold(k.handle)} ${dim(k.dir)}\n  ${k.description || dim('(no description)')}`).join('\n')}\n`
                            : `no skills; add folders with a SKILL.md to ${skillDirs(opts.cwd).join(' or ')}\n`
                    );
                    break;
                }
                case 'usage':
                    try {
                        if (spending.steps) process.stdout.write(`This session: ${formatCredits(spending.total)} in API credits\n`);
                        process.stdout.write(`${formatUsage(await fetchUsage((await LumoApi.accountSession()) ?? (await LumoApi.fromStoredSession())))}\n`);
                    } catch (error) {
                        process.stdout.write(red(`${(error as Error).message}\n`));
                    }
                    break;
                case 'clear':
                    agent.turns = [];
                    lastShare = undefined;
                    lastUsage = undefined;
                    process.stdout.write('conversation cleared\n');
                    break;
                case 'commands':
                    process.stdout.write(
                        loadedCommands.length
                            ? `${loadedCommands.map((c) => `${bold(`/${c.name}`)}${c.argumentHint ? ` ${dim(c.argumentHint)}` : ''}\n  ${c.description.slice(0, 160)}`).join('\n')}\n`
                            : `no custom commands; add <name>.md files to ${commandDirs(opts.cwd).join(' or ')}\n`
                    );
                    break;
                default: {
                    const expanded = await customCommand(input, opts.cwd);
                    if (expanded === undefined) {
                        process.stdout.write(`unknown command /${cmd}\n`);
                        break;
                    }
                    await turn(expanded);
                }
            }
            continue;
        }
        await turn(input);
    }
    rl.close();
    if (toWindow) {
        if (tty) process.stdout.write('\x1b[?2004l');
        return runWindow(opts, agent);
    }
    // Let a title still on its way be saved (bounded wait).
    await Promise.race([titling, new Promise((r) => setTimeout(r, 10_000).unref())]);
    process.stdout.write(dim(isEphemeral() ? '\nSession not saved (--no-save).\n' : `\nSession saved. Resume with: lumo-cli -r ${opts.sessionId} (or -c in this folder)\n`));
}

/** Old form, kept working: `login --api-key` with no key after it means: read the key (hidden or from stdin), as `keys add`. */
function loginKeyArgs(argv: string[]): string[] {
    if (!argv.includes('login')) return argv;
    return argv.map((a, i) => (a === '--api-key' && (i === argv.length - 1 || argv[i + 1]!.startsWith('-')) ? '--with-api-key' : a));
}

async function main(): Promise<void> {
    const { values, positionals } = parseArgs({
        args: loginKeyArgs(process.argv.slice(2)),
        allowPositionals: true,
        options: {
            print: { type: 'boolean', short: 'p' },
            model: { type: 'string', short: 'm' },
            thinking: { type: 'boolean' },
            mode: { type: 'string' },
            'auto-edit': { type: 'boolean' },
            yolo: { type: 'boolean' },
            plan: { type: 'boolean' },
            'no-web': { type: 'boolean' },
            'no-images': { type: 'boolean' },
            'no-browser': { type: 'boolean' },
            cwd: { type: 'string' },
            'session-id': { type: 'string' },
            resume: { type: 'string', short: 'r' },
            continue: { type: 'boolean', short: 'c' },
            name: { type: 'string', short: 'n' },
            'no-save': { type: 'boolean' },
            sign: { type: 'boolean' },
            check: { type: 'boolean' },
            notify: { type: 'boolean' },
            provider: { type: 'string' },
            days: { type: 'string' },
            save: { type: 'boolean' },
            'base-url': { type: 'string' },
            md: { type: 'boolean' },
            all: { type: 'boolean' },
            'output-format': { type: 'string', short: 'o' },
            'input-format': { type: 'string' },
            'client-type': { type: 'string' },
            'api-key': { type: 'string' },
            auth: { type: 'string' },
            'with-api-key': { type: 'boolean' },
            'compact-at': { type: 'string' },
            'context-window': { type: 'string' },
            'append-system-prompt': { type: 'string' },
            'answer-now': { type: 'boolean' },
            aspect: { type: 'string' },
            'json-schema': { type: 'string' },
            'no-title': { type: 'boolean' },
            'skill-dir': { type: 'string', multiple: true },
            'mcp-config': { type: 'string', multiple: true },
            'strict-mcp-config': { type: 'boolean' },
            'no-hooks': { type: 'boolean' },
            'plugin-dir': { type: 'string', multiple: true },
            'claude-plugins': { type: 'boolean' },
            'max-turns': { type: 'string' },
            'quota-reserve': { type: 'string' },
            'no-thinking': { type: 'boolean' },
            effort: { type: 'string' },
            acp: { type: 'boolean' },
            terminal: { type: 'boolean' },
            'from-icon': { type: 'boolean' },
            json: { type: 'boolean' },
            // Accepted for compatibility with hosts that launch Claude-style CLIs.
            verbose: { type: 'boolean' },
            'include-partial-messages': { type: 'boolean' },
            version: { type: 'boolean', short: 'v' },
            help: { type: 'boolean', short: 'h' },
        },
    });

    if (values.help) {
        process.stdout.write(HELP);
        return;
    }
    if (values.version) {
        process.stdout.write(`${CLI_VERSION}\n`);
        return;
    }

    setApiKeyOverride(values['api-key']);
    if (values.auth) {
        if (values.auth !== 'plan' && values.auth !== 'api-key') fail(`unknown auth "${values.auth}" (plan, api-key)`);
        setPreferredAuth(values.auth);
    }

    const [first, ...rest] = positionals;
    if (values.provider || values['base-url']) {
        setActiveProvider(await resolveProvider({ ...(values.provider ? { provider: values.provider } : {}), ...(values['base-url'] ? { baseUrl: values['base-url'] } : {}), ...(values.model ? { model: values.model } : {}) }));
    }
    if (first === 'keys' && rest[0] === 'add') {
        if (rest[1]) fail('give the key typed hidden or piped in, not as an argument (it would stay in the shell history): lumo-cli keys add');
        return cmdKeysAdd();
    }
    if (first === 'keys' && rest[0] === 'forget') {
        await clearApiKey();
        process.stdout.write('Forgot the saved API key on this computer. It is still valid on your account: `lumo-cli keys delete <name>` revokes it.\n');
        return;
    }
    if (first === 'keys') {
        const api = await LumoApi.fromStoredSession();
        const sub = rest[0];
        const when = (t: number) => (t ? new Date(t * 1000).toISOString().slice(0, 10) : '?');
        if (sub === 'create') {
            const days = values.days ? Number(values.days) : 90;
            const { key, secret } = await createKey(api, rest.slice(1).join(' ') || defaultKeyName(), days);
            if (values.save) {
                await saveApiKey(secret);
                process.stdout.write(
                    `${green('Created')} ${bold(key.name)} (expires ${when(key.expires)}) and saved it for lumo-cli. ` +
                        dim('Use it with --auth api-key; turns with it are billed in API credits.\n')
                );
            } else {
                process.stdout.write(`${green('Created')} ${bold(key.name)} (expires ${when(key.expires)}). The key, shown only this once:\n\n${secret}\n\n`);
            }
            return;
        }
        if (sub === 'delete') {
            const gone = await deleteKey(api, rest.slice(1).join(' '));
            process.stdout.write(`deleted ${bold(gone.name)} (${gone.id})\n`);
            return;
        }
        const list = await listKeys(api);
        process.stdout.write(
            list.length
                ? `${list.map((k) => `${bold(k.name)}  ${dim(`created ${when(k.created)} · expires ${when(k.expires)} · ${k.id}`)}`).join('\n')}\n`
                : 'no Lumo API keys (lumo-cli keys create [name] [--days N] [--save])\n'
        );
        return;
    }
    if (first === 'models') {
        const other = activeProvider();
        const list = other
            ? await providerModels(other)
            : (await fetchModels(await LumoApi.fromStoredSession())).map((m) => ({ id: m.id, context_window: m.max_context_length ?? m.context_window }));
        process.stdout.write(
            values.json
                ? `${JSON.stringify(list, null, 2)}\n`
                : `${list.map((m) => `${m.id}${m.context_window ? dim(`  ${Math.round(m.context_window / 1000)}k`) : ''}`).join('\n')}\n`
        );
        return;
    }
    if (first === 'providers') {
        const sub = rest[0];
        if (sub === 'set-key') {
            const name = rest[1];
            if (!name) fail('usage: lumo-cli providers set-key <name>   (the key is read from stdin or typed hidden)');
            const key = (process.stdin.isTTY ? await readHidden(`API key for ${name}: `) : await new Response(process.stdin as unknown as ReadableStream).text()).trim();
            if (!key) fail('no key given');
            process.stdout.write(`saved the key for ${name} in ${await saveProviderKey(name, key)}\n`);
            return;
        }
        if (sub === 'remove-key') {
            await deleteProviderKey(rest[1] ?? '');
            process.stdout.write(`forgot the key for ${rest[1] ?? ''}\n`);
            return;
        }
        const custom = await customProviders();
        const rows = [...Object.entries(PRESETS).filter(([n]) => !custom[n]), ...Object.entries(custom)].map(
            ([n, c]) => `${bold(n.padEnd(12))} ${c.base_url}${c.model ? dim(`  model ${c.model}`) : ''}${c.api_key_env ? dim(`  key $${c.api_key_env}`) : ''}${custom[n] ? dim('  (providers.json)') : ''}`
        );
        process.stdout.write(`${rows.join('\n')}\n${dim(`Use one with --provider <name> -m <model>; add your own in ${providersFile()}.`)}\n`);
        return;
    }
    // Kept for the guides written before `keys add`: a key is added to the sign-in, it is not a sign-in.
    if ((first === 'login' || (first === 'auth' && rest[0] === 'login')) && (values['with-api-key'] || values['api-key'])) {
        process.stderr.write(dim('(now: lumo-cli keys add)\n'));
        return cmdKeysAdd(values['api-key']);
    }
    if (first === 'login') return cmdLogin(Boolean(values['no-browser']));
    if (first === 'logout') {
        await clearSession();
        await clearApiKey();
        process.stdout.write('Signed out locally (session and saved API key).\n');
        return;
    }
    if (first === 'status') return cmdStatus();
    // Before 0.23.1 the icon had a command of its own: `gui` and View do it now, and this still answers.
    if (first === 'icon') {
        if (rest[0] === 'remove') {
            await setWindow(false);
            process.stdout.write('Icon removed. lumo-cli now starts in the terminal. Your conversations and files stay on this computer.\n');
        } else if (rest.length) fail('use lumo-cli icon or lumo-cli icon remove');
        else await makeIcon();
        return;
    }
    if (first === 'trust') {
        const dir = resolvePath(rest[0] ?? values.cwd ?? process.cwd());
        await trustFolder(dir);
        const need = await projectNeedsTrust(dir);
        process.stdout.write(`Trusted ${dir}${need.hooks || need.allow ? ` (${need.hooks} hook(s), ${need.allow} allow rule(s) now active)` : ''}.\n`);
        return;
    }
    if (first === 'usage') {
        process.stdout.write(`${formatUsage(await fetchUsage((await LumoApi.accountSession()) ?? (await LumoApi.fromStoredSession()), Number(rest[0]) || 7))}\n`);
        return;
    }
    if (first === 'plugin' || first === 'plugins') {
        await cmdPlugin(rest, values.cwd ?? process.cwd());
        return;
    }
    if (first === 'proton-plugins') {
        const sub = rest[0];
        const names = rest.slice(1);
        if (sub === 'enable' || sub === 'disable') {
            if (!names.length) fail(`usage: lumo-cli proton-plugins ${sub} <name...>|all`);
            if (sub === 'enable') {
                const on = await enableProtonPlugins(names);
                process.stdout.write(`${green('Enabled')}: ${on.map((p) => `proton-${p.name}`).join(', ')} (${on.reduce((n, p) => n + p.skills.length, 0)} skills). Lumo picks a skill when a request matches; /skills lists them.\n`);
            } else {
                const off = await disableProtonPlugins(names);
                process.stdout.write(off.length ? `disabled: ${off.map((n) => `proton-${n}`).join(', ')}\n` : 'nothing to disable\n');
            }
            return;
        }
        const on = new Set(await enabledProtonPlugins());
        process.stdout.write(
            `${PROTON_CATALOG.plugins
                .map((p) => `${on.has(p.name) ? green('●') : dim('○')} ${bold(p.name.padEnd(19))} ${p.description} ${dim(`(${p.skills.map((s) => s.name).join(', ')})`)}`)
                .join('\n')}\n${dim(`Proton's plugins from the Lumo apps (GPL-3.0). Enable: lumo-cli proton-plugins enable <name>|all`)}\n`
        );
        return;
    }
    if (first === 'schedule') {
        const sub = rest[0];
        if (sub === 'add') {
            const cron = rest[1];
            const prompt = rest.slice(2).join(' ').trim();
            if (!cron || !prompt) fail('usage: lumo-cli schedule add "<minute hour day month weekday>" -p "<prompt>" [--name n] [--mode auto-edit|plan] [-m model] [--notify]');
            const mode = (values.mode ?? 'auto-edit') as string;
            if (mode !== 'auto-edit' && mode !== 'plan') fail('a schedule runs with nobody to approve: --mode auto-edit (reads and edits files in the folder) or plan (reads only)');
            const { schedule, backend } = await addSchedule({
                name: values.name ?? prompt.slice(0, 40),
                cron,
                prompt,
                cwd: resolvePath(values.cwd ?? process.cwd()),
                mode,
                ...(values.model ? { model: values.model } : {}),
                notify: Boolean(values.notify),
            });
            process.stdout.write(
                `${green('Scheduled')} ${bold(schedule.name)} (${schedule.id}) at "${schedule.cron}" with ${backend === 'cron' ? 'crontab' : 'a systemd user timer'}, in ${schedule.cwd}, mode ${schedule.mode}.\n` +
                    dim(`Each run uses your Lumo plan like a -p prompt. Commands, network access and actions that need a yes are refused. Log: lumo-cli schedule log ${schedule.id}\n`)
            );
            return;
        }
        if (sub === 'remove') {
            process.stdout.write((await removeSchedule(rest[1] ?? '')) ? `removed "${rest[1]}"\n` : `no schedule "${rest[1]}"\n`);
            return;
        }
        if (sub === 'run') {
            process.exitCode = await runSchedule(rest[1] ?? '');
            return;
        }
        if (sub === 'log') {
            const s = (await loadSchedules()).find((x) => x.id === rest[1] || x.name === rest[1]);
            if (!s) fail(`no schedule "${rest[1] ?? ''}"`);
            process.stdout.write((await readFile(logFile(s.id), 'utf8').catch(() => 'no runs yet\n')).slice(-20_000));
            return;
        }
        const list = await loadSchedules();
        process.stdout.write(
            list.length
                ? `${list.map((s) => `${s.id}  ${bold(s.name)}  ${cyan(s.cron)}  ${dim(`${s.mode} · ${s.cwd}${s.notify ? ' · notify' : ''}`)}`).join('\n')}\n`
                : 'no schedules (lumo-cli schedule add "0 9 * * 1-5" -p "<prompt>")\n'
        );
        return;
    }
    if (first === 'update') {
        const kind = await installKind();
        let latest: string;
        try {
            latest = await latestVersion(kind);
        } catch (error) {
            fail(`cannot check for updates: ${(error as Error).message}`);
        }
        if (compareVersions(latest, CLI_VERSION) <= 0) {
            process.stdout.write(`lumo-cli ${CLI_VERSION} is the latest version.\n`);
            return;
        }
        if (rest.includes('--check') || values.check) {
            process.stdout.write(`lumo-cli ${latest} is available (you have ${CLI_VERSION}): ${updateCommand(kind)}\n`);
            return;
        }
        if (kind === 'npm') {
            process.stdout.write(`lumo-cli ${latest} is available (you have ${CLI_VERSION}). lumo-cli was installed with npm: update it with\n  ${updateCommand(kind)}\n`);
            return;
        }
        await selfUpdate(latest, (line) => process.stdout.write(dim(`${line}\n`)));
        process.stdout.write(`${green('Updated')} to lumo-cli ${latest}.\n`);
        return;
    }
    if (first === 'mcp') {
        const sub = rest[0];
        if (sub === 'serve' && rest[1] === 'proton-mail') {
            await serveProtonMail();
            await new Promise<void>((resolve) => process.stdin.on('close', resolve));
            return;
        }
        if (sub === 'add' && rest[1] === 'proton-mail' && !rest[2]) {
            process.stdout.write(
                `Proton Mail through Proton Mail Bridge: Bridge decrypts your mail on this computer and serves it on 127.0.0.1.\n` +
                    dim(`Open Bridge, choose your account and copy the IMAP/SMTP settings it shows. The password is Bridge's, not your Proton password.\n`)
            );
            const rl = createInterface({ input: process.stdin, output: process.stdout });
            const q = (text: string, def = '') => new Promise<string>((r) => rl.question(`${text}${def ? dim(` [${def}]`) : ''}: `, (a) => r(a.trim() || def)));
            const username = await q('Bridge username');
            const imapPort = await q('IMAP port', '1143');
            const smtpPort = await q('SMTP port', '1025');
            const sec = await q('Security (starttls or ssl)', 'starttls');
            rl.close();
            const password = (await readHidden('Bridge password: ')).trim();
            if (!username || !password) fail('username and password are needed');
            const kc = await systemKeychain();
            let where = 'the system keychain';
            try {
                if (!kc) throw new Error('no keychain');
                await kc.set(password, BRIDGE_KEYCHAIN_ACCOUNT);
            } catch {
                await writeFile(bridgePasswordFile(), JSON.stringify({ password }), { mode: 0o600 });
                where = bridgePasswordFile();
            }
            const self = await selfCommand();
            await addPersonalServer('proton-mail', {
                command: self[0]!,
                args: [...self.slice(1), 'mcp', 'serve', 'proton-mail'],
                env: { BRIDGE_USERNAME: username, BRIDGE_IMAP_PORT: imapPort, BRIDGE_SMTP_PORT: smtpPort, BRIDGE_SECURITY: sec },
            });
            process.stdout.write(`${green('Added')} proton-mail to ${personalMcpFile()} (password in ${where}). Check it with: lumo-cli mcp tools proton-mail\n`);
            return;
        }
        if (sub === 'add') {
            const name = rest[1];
            if (!name) fail('usage: lumo-cli mcp add <name> <command> [args...]  |  mcp add <name> --url <url>');
            const url = rest[2] === '--url' ? rest[3] : undefined;
            if (url) await addPersonalServer(name, { type: url.endsWith('/sse') ? 'sse' : 'http', url });
            else if (rest[2]) await addPersonalServer(name, { command: rest[2], args: rest.slice(3) });
            else fail('missing command or --url');
            process.stdout.write(`added "${name}" to ${personalMcpFile()}\n`);
            return;
        }
        if (sub === 'remove') {
            const name = rest[1] ?? '';
            const removed = await removePersonalServer(name);
            if (removed) await forgetAuth(name);
            if (removed && name === 'proton-mail') {
                await (await systemKeychain())?.delete(BRIDGE_KEYCHAIN_ACCOUNT).catch(() => undefined);
                await rm(bridgePasswordFile(), { force: true });
            }
            process.stdout.write(removed ? `removed "${name}"\n` : `no server "${name}"\n`);
            return;
        }
        if (sub === 'enable' || sub === 'disable') {
            const name = rest[1] ?? '';
            const ok = await setPersonalServerDisabled(name, sub === 'disable');
            process.stdout.write(ok ? `${sub}d "${name}"\n` : `no server "${name}" in ${personalMcpFile()}\n`);
            return;
        }
        const cwd = values.cwd ?? process.cwd();
        const configs = await loadMcpConfigs(values['mcp-config'] ?? [], cwd);
        if (sub === 'login') {
            const name = rest[1] ?? '';
            const config = configs[name];
            if (!config) fail(`no MCP server "${name}" (lumo-cli mcp list)`);
            const res = await mcpLogin(name, config, cwd, (url) => {
                process.stdout.write(`\nOpen this link to sign in to ${name}:\n\n  ${url.href}\n\nWaiting (5 minutes at most)…\n`);
                if (!values['no-browser']) openBrowser(url.href);
            });
            process.stdout.write(res.already ? `${name}: already signed in (${res.tools} tools).\n` : `${green('Signed in')} to ${name}: ${res.tools} tools.\n`);
            return;
        }
        if (sub === 'logout') {
            await forgetAuth(rest[1] ?? '');
            process.stdout.write(`forgot the sign-in of "${rest[1] ?? ''}"\n`);
            return;
        }
        if (sub === 'tools') {
            const name = rest[1] ?? '';
            if (!configs[name]) fail(`no MCP server "${name}"`);
            const hub = await McpHub.connect({ [name]: configs[name]! }, cwd);
            const st = hub.status[0]!;
            process.stdout.write(
                st.ok
                    ? `${hub.tools.map((t) => `${bold(t.definition.function.name)}${t.readOnly ? dim(' (read-only)') : ''}\n  ${dim(t.definition.function.description.slice(0, 160))}`).join('\n')}\n`
                    : `${red(st.error ?? 'failed')}\n`
            );
            await hub.close();
            return;
        }
        const hub = await McpHub.connect(configs, cwd);
        const disabled = (await personalServers()).filter((x) => x.disabled).map((x) => x.name);
        process.stdout.write(`${formatMcpStatus(hub.status)}${disabled.length ? `\n${dim(`disabled: ${disabled.join(', ')}`)}` : ''}\n`);
        const deferred = hub.tools.filter((t) => t.deferred).length;
        if (deferred) process.stdout.write(dim(`${deferred} tools are looked up by Lumo when needed (search_tools), not all sent\n`));
        await hub.close();
        return;
    }
    if (first === 'sessions' && rest[0] === 'search') {
        const query = rest.slice(1).join(' ');
        if (!query) fail('usage: lumo-cli sessions search <words> [--all]  (--all: every folder)');
        const hits = await searchSessions(query, { cwd: values.cwd ?? process.cwd(), allFolders: Boolean(values.all), limit: 15 });
        process.stdout.write(
            hits.length
                ? `${hits.map((h) => `${h.id}  ${dim(h.updatedAt.slice(0, 16).replace('T', ' '))}  ${bold(h.title)}\n  ${dim(h.snippet)}`).join('\n')}\n${dim('resume with: lumo-cli -r <id>')}\n`
                : `No session matches${values.all ? '' : ' in this folder (--all: every folder)'}.\n`
        );
        return;
    }
    if (first === 'export') {
        const id = rest[0] ?? (await latestSession(values.cwd ?? process.cwd()))?.id;
        const saved = id ? await loadSavedSession(id) : null;
        if (!saved) fail(id ? `no saved session "${id}"` : 'no saved session in this folder; give an id (lumo-cli sessions)');
        process.stdout.write(values.json ? `${JSON.stringify(saved, null, 2)}\n` : sessionMarkdown(saved));
        return;
    }
    if (first === 'sessions') {
        const list = await listSessions(30);
        process.stdout.write(list.length ? `${list.map(formatSession).join('\n')}\n` : 'No saved sessions.\n');
        return;
    }
    if (first === 'auth' && rest[0] === 'status') {
        // Machine-readable access check for hosts (Reasonance recipe `access.reader: json-flag`).
        const session = await loadSession();
        const key = await apiKey();
        const loggedIn = Boolean(session || key);
        process.stdout.write(
            `${JSON.stringify({ loggedIn, ...(session ? { since: session.createdAt } : {}), ...(key ? { apiKey: key.source } : {}) })}\n`
        );
        process.exitCode = loggedIn ? 0 : 1;
        return;
    }
    if (first === 'auth' && rest[0] === 'login') return cmdLogin(Boolean(values['no-browser']));

    // With --provider, -m names the service's model (kept in the provider); Lumo's model choice stays unused.
    const model = (activeProvider() ? 'lumo-max' : (values.model ?? 'lumo-max')) as ModelChoice;
    if (!(MODELS as readonly string[]).includes(model)) fail(`unknown model "${model}" (${MODELS.join(', ')}; another service: --provider)`);
    let mode: PermissionMode = 'ask';
    if (values.mode) {
        const m = parseMode(values.mode);
        if (!m) fail(`unknown mode "${values.mode}" (${PERMISSION_MODES.join(', ')})`);
        mode = m;
    }
    if (values['auto-edit']) mode = 'auto-edit';
    if (values.yolo) mode = 'yolo';
    if (values.plan) mode = 'plan';
    const aspect = values.aspect as ImageAspectRatio | undefined;
    if (aspect && !(IMAGE_ASPECT_RATIOS as readonly string[]).includes(aspect)) fail(`unknown aspect "${aspect}" (${IMAGE_ASPECT_RATIOS.join(', ')})`);
    const jsonSchema = values['json-schema'] ? await loadJsonSchema(values['json-schema']) : undefined;
    const outputFormat = (values['output-format'] ?? 'text') as Options['outputFormat'];
    const inputFormat = (values['input-format'] ?? 'text') as Options['inputFormat'];
    if (!['text', 'stream-json'].includes(outputFormat)) fail(`unknown output format "${outputFormat}"`);
    if (!['text', 'stream-json'].includes(inputFormat)) fail(`unknown input format "${inputFormat}"`);

    const fromIcon = Boolean(values['from-icon']) && first === 'gui';
    if (fromIcon && (await startedFromIcon())) return;
    const cwd = values.cwd ?? (fromIcon ? await makeLumoFolder() : process.cwd());
    const fromSettings = (key: string): string | undefined => {
        for (const { data } of settingsList) if (typeof data[key] === 'string' || typeof data[key] === 'number') return String(data[key]);
        return undefined;
    };
    const settingsList = (await readSettings(cwd).catch(() => [])).slice().reverse(); // project before user
    const settingOff = (key: string) => settingsList.find(({ data }) => typeof data[key] === 'boolean')?.data[key] === false;
    const signSetting = settingsList.find(({ data }) => data.sign !== undefined)?.data.sign;
    const signature = values.sign || signSetting === true ? DEFAULT_SIGNATURE : typeof signSetting === 'string' && signSetting.trim() ? signSetting.trim() : undefined;
    const compactAtText = values['compact-at'] ?? fromSettings('compactAt');
    const compactAt = compactAtText ? parseCompactAt(compactAtText) : DEFAULT_COMPACT_AT;
    if (!compactAt) fail(`invalid --compact-at "${compactAtText}" (a share like 80% or tokens like 100k)`);
    const windowText = values['context-window'] ?? fromSettings('contextWindow');
    const contextWindow = windowText ? parseTokens(windowText) : undefined;
    if (windowText && !contextWindow) fail(`invalid --context-window "${windowText}" (tokens, like 128k)`);

    // --effort, then LUMO_CLI_EFFORT, then settings.json.
    const effortText = values.effort ?? (parseEffort(process.env.LUMO_CLI_EFFORT) ? undefined : fromSettings('effort'));
    if (effortText !== undefined) {
        const effort = parseEffort(effortText);
        if (!effort) fail(`unknown effort "${effortText}" (${REASONING_EFFORTS.join(', ')})`);
        setEffort(effort);
    }

    const reserveText = values['quota-reserve'] ?? fromSettings('quotaReserve');
    const quotaReserve = reserveText === undefined ? LOW_QUOTA_RESERVE : Number.parseInt(reserveText, 10);
    if (!Number.isInteger(quotaReserve) || quotaReserve < 0) fail(`invalid --quota-reserve "${reserveText}" (messages, 0 or more)`);

    if (values['no-save']) setEphemeral(true);
    let continued: string | undefined;
    if (values.continue) {
        continued = (await latestSession(cwd))?.id;
        if (!continued) fail(`no saved session in ${cwd} to continue`);
    }

    const opts: Options = {
        compactAt,
        ...(signature ? { sign: signature } : {}),
        updateCheck: !settingOff('updateCheck') && process.env.LUMO_CLI_NO_UPDATE_CHECK !== '1' && !process.env.CI,
        pluginAutoUpdate: !settingOff('pluginAutoUpdate') && process.env.LUMO_CLI_NO_PLUGIN_UPDATE !== '1' && !process.env.CI,
        bell: !settingOff('bell') && process.env.LUMO_CLI_BELL !== '0',
        terminalTitle: !settingOff('terminalTitle'),
        ...(contextWindow ? { contextWindow } : {}),
        model,
        // Reasoning is on unless turned off (as Claude Code thinks on every step); --thinking is still accepted.
        thinking: values['no-thinking'] ? false : values.thinking ? true : !settingOff('thinking'),
        quotaReserve,
        mode,
        web: !values['no-web'],
        images: !values['no-images'],
        cwd,
        sessionId: continued ?? values.resume ?? values['session-id'] ?? randomUUID(),
        resume: Boolean(values.resume || continued),
        ...(values.name ? { name: values.name } : {}),
        outputFormat,
        inputFormat,
        clientType: (values['client-type'] ?? 'frontend') as ClientType,
        ...(values['append-system-prompt'] ? { appendSystemPrompt: values['append-system-prompt'] } : {}),
        answerNow: Boolean(values['answer-now']),
        ...(aspect ? { aspect } : {}),
        ...(jsonSchema ? { jsonSchema } : {}),
        titles: !values['no-title'] && !values['no-save'] && !values.name,
        skillDirs: values['skill-dir'] ?? [],
        mcpConfigs: values['mcp-config'] ?? [],
        strictMcp: Boolean(values['strict-mcp-config']),
        noHooks: Boolean(values['no-hooks']),
        pluginDirs: values['plugin-dir'] ?? [],
        claudePlugins: Boolean(values['claude-plugins']),
        ...(values['max-turns'] ? { maxTurns: Math.max(1, Number.parseInt(values['max-turns'], 10) || 60) } : {}),
    };

    const prompt = [first, ...rest].filter((x): x is string => typeof x === 'string').join(' ') || undefined;

    if (first === 'gui' && !rest.length) {
        if (values.acp || values.print || outputFormat !== 'text' || inputFormat !== 'text') fail('gui opens a window: it does not go with -p, --acp or stream-json');
        const why = noWindowReason();
        if (why) fail(`the window cannot open here: ${why}`);
        return runWindow(opts, undefined, fromIcon);
    }
    if (values.acp) return runAcp(opts);
    if (outputFormat === 'stream-json' || inputFormat === 'stream-json') {
        if (inputFormat !== 'stream-json' && !prompt) fail('a prompt is required with --output-format stream-json');
        return runStreamJson(opts, prompt);
    }
    if (values.print) {
        let p = prompt;
        if (!p && !process.stdin.isTTY) {
            const chunks: Buffer[] = [];
            for await (const c of process.stdin) chunks.push(c as Buffer);
            p = Buffer.concat(chunks).toString('utf8').trim();
        }
        if (!p) fail('-p needs a prompt');
        return runPrint(opts, p);
    }
    // The window by itself only when the person chose it there, and only for a plain start at a terminal.
    if (!prompt && !values.terminal && process.stdin.isTTY && process.stdout.isTTY && !noWindowReason() && !inEditor() && !process.env.CI) {
        // lumo-cli or Node.js may have moved since the icon was made
        if (await staleLauncher(await selfCommand(), CLI_VERSION)) await drawIcon().catch(() => undefined);
        if ((await readPrefs()).alwaysOpen) return runWindow(opts);
        if (!opts.resume && !(await hasLauncher()) && (await firstMention()) && (await wantsWindow())) return runWindow(opts);
    }
    return runInteractive(opts, prompt);
}

// `lumo-cli -p … | head`: the reader has closed the pipe, so there is nobody left to write to. Exit quietly, as other commands do.
for (const stream of [process.stdout, process.stderr]) {
    stream.on('error', (error: NodeJS.ErrnoException) => {
        if (error.code === 'EPIPE') process.exit(0);
        throw error;
    });
}

main()
    .then(() => mcpHub?.close())
    .catch((error: unknown) => {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
        fail(`${error.message}\nYour session may have expired: run \`lumo-cli login\`.`);
    }
    fail(error instanceof Error ? error.message : String(error));
});
