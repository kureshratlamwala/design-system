/** npm test: build the docs, then run every check. Stops at the first failure. */
import { execFileSync } from 'child_process';
const html = '../out/v2.html';
const steps = [
  ['tokens: every value in the theme and components comes from a token', ['scripts/token-audit.mjs', '--fail']],
  ['build (tokens, px/hex guards, docs)', ['scripts/build.mjs', html]],
  ['units: rem everywhere', ['tests/units.mjs', html]],
  ['conformance: frozen specs + forced = real states', ['tests/conformance.mjs', html]],
  ['accessibility: every page', ['tests/a11y.mjs', html]],
  ['accessibility: open popups', ['tests/a11y-popups.mjs', html]],
];
for (const [name, args] of steps) {
  console.log(`\n▶ ${name}`);
  execFileSync(process.execPath, args, { stdio: 'inherit' });
}
console.log('\nAll checks passed.');
