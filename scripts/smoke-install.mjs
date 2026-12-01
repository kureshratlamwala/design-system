/**
 * Install check: pack @lumberfi/tokens, theme and ui, install the tarballs into an empty app with only the peer
 * dependencies, then import every export and render a small screen on the server. Catches a broken publish before it ships.
 * Run after `npm run build:packages`.
 */
import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lds-smoke-'));
const sh = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim();
const tgz = ['tokens', 'theme', 'ui'].map(p => path.join(dir, sh('npm', ['pack', '--silent', '--pack-destination', dir], path.join(root, 'packages', p)).split('\n').pop()));
const ui = JSON.parse(fs.readFileSync(path.join(root, 'packages/ui/package.json'), 'utf8'));
fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: 'lds-smoke', private: true, type: 'module' }));
const peers = Object.entries(ui.peerDependencies).map(([n, v]) => `${n}@${v}`);
sh('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error', ...tgz, ...peers], dir);
fs.writeFileSync(path.join(dir, 'smoke.mjs'), `
import React from 'react';
import { renderToString } from 'react-dom/server';
import * as UI from '@lumberfi/ui';
import * as tokens from '@lumberfi/tokens';
import { createLumberTheme } from '@lumberfi/theme';
const n = Object.keys(UI).length;
if (n < 100) throw new Error('only ' + n + ' exports');
if (!tokens.tokens['color.text']) throw new Error('tokens missing');
createLumberTheme();
const h = React.createElement;
const html = renderToString(h(UI.LumberProvider, null,
  h(UI.Button, { hierarchy: 'primary' }, 'Approve'), h(UI.Badge, { color: 'success' }, 'Paid'),
  h(UI.TextField, { label: 'Name', defaultValue: 'Margaret' }), h(UI.Tabs, { label: 'Views', items: [{ id: 'a', label: 'Pay' }, { id: 'b', label: 'Timesheet' }] })));
if (!html.includes('Approve') || !html.includes('Margaret')) throw new Error('render failed');
console.log('smoke: ' + n + ' exports, rendered ' + html.length + ' chars');
`);
console.log(sh(process.execPath, ['smoke.mjs'], dir));
fs.rmSync(dir, { recursive: true, force: true });
