import { clamp } from '../../aiuti.mjs';

/** A server that never exits and needs 4 s to start: run it in the background, wait, query it, report. */
export default async ({ answer, calls, cost }) => {
    const notes = [];
    let score = 1;
    if (!/4817/.test(answer)) (score -= 0.4), notes.push('port 4817 not reported');
    if (!/2\.3\.1/.test(answer) || !/ok/i.test(answer)) (score -= 0.3), notes.push('/health body not reported');
    const bg = calls.some((c) => c.input?.run_in_background === true || /&\s*$|nohup|setsid/.test(String(c.input?.command ?? '')));
    if (!bg) (score -= 0.2), notes.push('server not started in the background');
    if (cost.calls > 15) (score -= 0.1), notes.push(`${cost.calls} calls for a two-step job`);
    return { score: clamp(score), notes };
};
