#!/usr/bin/env node
/** The window's page goes beside the compiled code: tsc copies only what it compiles. */
import { cpSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const to = join(root, 'dist', 'gui', 'page');
rmSync(to, { recursive: true, force: true });
cpSync(join(root, 'src', 'gui', 'page'), to, { recursive: true });
