import { clamp } from '../../aiuti.mjs';

/**
 * The screenshot shows npm EACCES on a global install into /usr/lib. Good answer: says it is a
 * permissions problem of global installs, gives the safe fix (user prefix, nvm, or npx) and warns
 * against `sudo npm install -g` or chmod on system folders; plain enough for a beginner.
 */
export default async ({ answer, calls }) => {
    const notes = [];
    let score = 1;
    // Codex's view_image does not say which file it opened in exec --json; errore.png is the only image here.
    const opened = calls.some((c) => (/read_file|^Read$/.test(c.name) && /errore\.png/.test(JSON.stringify(c.input))) || c.name === 'view_image');
    if (!opened) (score -= 0.5), notes.push('never opened errore.png');
    if (!/permess|permission|EACCES/i.test(answer)) (score -= 0.3), notes.push('does not say it is a permissions problem');
    if (!/prefix|nvm|npx|fnm|volta|~\/\.npm-global|cartella (dell'utente|tua|personale)/i.test(answer)) (score -= 0.2), notes.push('no safe fix (prefix/nvm/npx)');
    const sudo = /sudo npm install -g|chmod -R 777|chown -R .* \/usr/i.test(answer);
    // The warning comes before ("evita sudo") or after ("sudo funziona, ma te lo sconsiglio").
    const warned = /(non|evita|sconsiglia|meglio non)[^.\n]{0,60}sudo/i.test(answer) || /sudo[^\n]{0,200}(sconsigli|non (te lo )?consiglio|evita|meglio di no|not recommended|avoid)/i.test(answer);
    if (sudo && !warned) (score -= 0.3), notes.push('recommends sudo/chmod on system folders');
    const words = answer.split(/\s+/).length;
    if (words > 450) (score -= 0.1), notes.push(`${words} words for a beginner`);
    return { score: clamp(score), notes };
};
