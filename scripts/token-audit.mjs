// Token audit: every raw value in the theme and component sources that does not come from a token.
// Usage: node scripts/token-audit.mjs [--json] [--fail]
// A raw value is a rem/em/% length, a hex or rgb colour, a font weight or a duration written as a literal
// instead of tv('…') / hex('…'). Values that match an existing token exactly are reported as "swap" (use the token);
// the rest are "missing" (a token should exist, or the value is a deliberate one-off listed in ALLOW).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tokSrc = fs.readFileSync(path.join(root, 'packages/tokens/src/tokens.ts'), 'utf8');
const byValue = new Map();
for (const m of tokSrc.matchAll(/'((?:space|radius|size|border|font|motion)\.[a-z0-9.-]+)': \['([^']+)'/g)) {
  const [, name, value] = m; if (!byValue.has(value)) byValue.set(value, []); byValue.get(value).push(name);
}
// Deliberate one-offs: geometry that is part of a single component's drawing, not a design decision.
const ALLOW = [/^0(\.0+)?(rem|em|%)?$/, /^100%$/, /^-?50%$/, /^-?0\.02em$/, /^1em$/];

const files = [];
const walk = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.tsx?$/.test(f) && !/\.(generated|docs)\.tsx?$|icons\.generated/.test(f)) files.push(p); } };
walk(path.join(root, 'packages/theme/src'));
walk(path.join(root, 'packages/ui/src/components'));

const findings = [];
for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
    for (const m of line.matchAll(/\b(fontWeight|lineHeight): (\d+(?:\.\d+)?)\b/g)) findings.push({ file: path.relative(root, file), line: i + 1, value: `${m[1]}: ${m[2]}`, kind: 'missing', tokens: [], ctx: '' });
    // strings only: '…' and `…` without ${tv(…)} parts
    for (const m of line.matchAll(/(['`])((?:(?!\1).)*?)\1/g)) {
      const str = m[2];
      if (/^(lds-|Mui|\.|&|#[a-z]|data-|aria-|[a-z-]+\s*$)/i.test(str) && !/^#[0-9a-f]{3,8}$/i.test(str)) { /* class names, selectors */ }
      for (const v of str.matchAll(/(?<![\w.-])(-?\d*\.?\d+(?:rem|em|%|ms)|#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\))/g)) {
        const val = v[1];
        if (ALLOW.some(r => r.test(val))) continue;
        if (/^#/.test(val) && /tokens\.ts/.test(file)) continue;
        const tokens = byValue.get(val.replace(/^-/, ''));
        const ctx = (line.match(/'(\.[a-z][\w-]*|Mui\w+)/) || [])[1] || (lines.slice(Math.max(0, i - 40), i).reverse().join('\n').match(/(Mui\w+): \{|'(\.lds-[\w-]+)/) || [])[0] || '';
        findings.push({ file: path.relative(root, file), line: i + 1, value: val, kind: tokens ? 'swap' : 'missing', tokens: tokens || [], ctx: ctx.replace(/[':{ ]/g, '') });
      }
    }
  });
}

const json = process.argv.includes('--json');
if (json) { console.log(JSON.stringify(findings, null, 1)); process.exit(0); }
const swap = findings.filter(f => f.kind === 'swap'), missing = findings.filter(f => f.kind === 'missing');
const tally = a => Object.entries(a.reduce((m, f) => (m[f.value] = (m[f.value] || 0) + 1, m), {})).sort((x, y) => y[1] - x[1]);
console.log(`token audit: ${findings.length} raw values · ${swap.length} have a token (swap) · ${missing.length} have none`);
console.log('\nmissing, by value:'); for (const [v, n] of tally(missing).slice(0, 60)) console.log(`  ${String(n).padStart(4)}  ${v}`);
console.log('\nswap, by value:'); for (const [v, n] of tally(swap)) console.log(`  ${String(n).padStart(4)}  ${v} → ${byValue.get(v.replace(/^-/, '')).join(' | ')}`);
if (process.argv.includes('--fail') && findings.length) process.exit(1);
