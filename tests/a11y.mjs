/** axe on every built docs page: no serious or critical violations. Usage: node tests/a11y.mjs <html> [routes…] (default: every page) */
import { site } from './site.mjs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
import path from 'path';
const file = process.argv[2];
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 } });
let routes = process.argv.slice(3);
if (!routes.length && process.env.LDS_ONLY) routes = process.env.LDS_ONLY.split(',').map(id => `c-${id}`);
if (!routes.length) { // default: every page in the docs navigation
  const p0 = await ctx.newPage(); await p0.goto(site(file) + '#home'); await p0.waitForTimeout(500);
  routes = await p0.evaluate(() => window.__LDS_ROUTES);
  await p0.close();
}
let bad = 0;
for (const r of routes) {
  const p = await ctx.newPage(); await p.goto(site(file) + '#' + r); await p.waitForTimeout(400);
  // Let open/fade transitions finish: axe measures contrast on what is painted, and a half-faded modal reads as low contrast.
  await p.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running'), null, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(100);
  const res = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  // Brand-blue #2970ff text (4.32:1) is a pending design decision: identified by the colour axe measured, reported separately.
  const BRAND = /^#2970ff$/i; const isBrand = n => (n.any || []).some(c => BRAND.test(c.data?.fgColor || '') || BRAND.test(c.data?.bgColor || ''));
  // The MUI X "Missing license key" watermark disappears once LUMBER_MUI_X_LICENSE is set: also reported separately.
  const isMark = n => /Missing license key/i.test(n.html || '');
  const known = res.violations.filter(x => x.id === 'color-contrast' && x.nodes.every(n => isBrand(n) || isMark(n)));
  for (const x of known) { const nb = x.nodes.filter(isBrand).length, nm = x.nodes.filter(isMark).length;
    console.log('KNOWN', r, [nb && `brand-blue contrast on ${nb} nodes`, nm && `licence watermark on ${nm} nodes`].filter(Boolean).join(', ')); }
  const v = res.violations.filter(x => ['serious', 'critical'].includes(x.impact) && !known.includes(x));
  if (v.length) { bad += v.length; v.forEach(x => console.log('A11Y', r, x.impact, x.id, '-', x.help, '|', x.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' ; '))); }
  await p.close();
}
await b.close(); console.log(`a11y: ${routes.length} pages, ${bad} serious/critical violations`); process.exit(bad ? 1 : 0);
