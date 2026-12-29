/** Loaded with node --import by varianti-revisore.mjs: the reviewer gets the tools it has inside lumo-cli, not all of them. */
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const load = (f) => import(pathToFileURL(join(process.env.LUMO_BENCH_DIST, 'agent', f)).href);
const { Agent } = await load('agent.js');
const { reviewerTool } = await load('review.js');
const run = Agent.prototype.run;
Agent.prototype.run = function (...args) {
    Object.assign(this.opts, { toolFilter: reviewerTool, agents: [], lookCheck: false, reasoning: true });
    return run.apply(this, args);
};
