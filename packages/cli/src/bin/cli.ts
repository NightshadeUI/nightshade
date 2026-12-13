#!/usr/bin/env node
import { readFileSync } from 'node:fs';

import { App } from '../main/App.js';

const pkg = new URL('../../package.json', import.meta.url);
const { version } = JSON.parse(readFileSync(pkg, 'utf8')) as { version: string };
await new App(version).run();
