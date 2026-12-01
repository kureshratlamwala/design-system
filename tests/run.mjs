/**
 * npm test                     token audit, prebuild, Vite build, then every check against `vite preview`.
 * npm test -- --only <folder>  the same, scoped to one component folder's doc ids (conformance, units, axe on its pages).
 * npm test -- --url <url>      run the browser checks against an already-running site (e.g. a Vercel preview); no build.
 * Stops at the first failure.
 */
import { execFileSync, spawn } from 'child_process';
import fs from 'fs';
import { fileURLToPath } from 'url';

const root = fileURLToPath(new URL('..', import.meta.url));
const arg = n => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : undefined; };
const env = { ...process.env };
const only = arg('--only');
if (only) {
  const dir = new URL(`../packages/ui/src/components/${only}/`, import.meta.url);
  if (!fs.existsSync(dir)) { console.error(`No component folder "${only}"`); process.exit(1); }
  env.LDS_ONLY = fs.readdirSync(dir).filter(f => f.endsWith('.docs.tsx')).map(f => f.replace(/\.docs\.tsx$/, '')).join(',');
  console.log(`Scoped to ${only}: ${env.LDS_ONLY}`);
}
const node = (name, args) => { console.log(`\n▶ ${name}`); execFileSync(process.execPath, args, { stdio: 'inherit', env, cwd: root }); };
const vite = (...a) => execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', ...a], { stdio: 'inherit', env, cwd: root });

let url = arg('--url'), server;
if (!url) {
  node('tokens: every value in the theme and components comes from a token', ['scripts/token-audit.mjs', '--fail']);
  node('prebuild: indexes, tokens, guards, API', ['scripts/prebuild.mjs']);
  console.log('\n▶ build: docs site (Vite)'); vite('build', 'apps/docs', '--logLevel', 'warn');
  url = 'http://localhost:4173/';
  server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', 'apps/docs', '--port', '4173', '--strictPort'], { cwd: root, env, stdio: 'ignore' });
  for (let t = 0; ; t++) { try { if ((await fetch(url)).ok) break; } catch { /* starting */ } if (t > 100) throw new Error('vite preview did not start'); await new Promise(r => setTimeout(r, 200)); }
}
try {
  node('units: rem everywhere', ['tests/units.mjs', url]);
  node('conformance: frozen specs + forced = real states', ['tests/conformance.mjs', url]);
  node('accessibility: every page', ['tests/a11y.mjs', url]);
  if (!env.LDS_ONLY) node('accessibility: open popups', ['tests/a11y-popups.mjs', url]);
  console.log('\nAll checks passed.');
} finally { server?.kill(); }
