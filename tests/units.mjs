/**
 * Units: every length is rem. Fails on any px value above 1px in the stylesheets (ours, MUI's, MUI X's), media queries,
 * inline styles, or visible text, on every docs page with its popups open.
 * Allowed: hairlines (≤ 1px) and the coordinates popups use to sit next to their trigger (measured at runtime, not design values).
 * Usage: node tests/units.mjs <built html>
 */
import { site } from './site.mjs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import path from 'path';
const file = process.argv[2];
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto(site(file) + '#home'); await p.waitForTimeout(500);
const only = process.env.LDS_ONLY ? process.env.LDS_ONLY.split(',').map(id => `c-${id}`) : null;
const routes = only ? ['fixtures', ...only] : ['fixtures', ...(await p.evaluate(() => window.__LDS_ROUTES))];
const found = new Map(); let gridGeom = 0;
for (const r of [...new Set(routes)]) {
  await p.goto(site(file) + '#' + r); await p.waitForTimeout(500);
  const t = p.locator('.dk-play__preview .lds-fieldbox').first();
  if (await t.count()) { await t.click(); await p.waitForTimeout(350); }
  const hits = await p.evaluate(() => {
    let gridInline = 0; const out = []; const PX = /(-?\d*\.?\d+)px\b/g; const big = v => [...v.matchAll(PX)].some(m => Math.abs(+m[1]) > 1);
    const scan = (rules) => { for (const rule of rules) {
      if (rule.cssRules && !(rule instanceof CSSStyleRule)) { const cond = rule.conditionText || rule.media?.mediaText || ''; if (big(cond)) out.push(`@media/container ${cond}`); scan(rule.cssRules); continue; }
      if (!(rule instanceof CSSStyleRule)) continue;
      for (let i = 0; i < rule.style.length; i++) { const k = rule.style[i]; const v = rule.style.getPropertyValue(k); if (big(v)) out.push(`${rule.selectorText.slice(0, 60)} { ${k}: ${v.slice(0, 60)} }`); } } };
    for (const s of document.styleSheets) { try { scan(s.cssRules); } catch { /* cross-origin font css */ } }
    const popper = e => e.closest('[data-popper-placement], .MuiPopper-root, .MuiPickerPopper-root, [role="tooltip"]');
    document.querySelectorAll('[style]').forEach(e => {
      let v = e.getAttribute('style');
      if (popper(e) && e.matches('[data-popper-placement], .MuiPopper-root, .MuiPickerPopper-root, .MuiTooltip-arrow, .MuiPopper-arrow')) v = v.replace(/(inset|transform|top|left|right|bottom)\s*:[^;]*;?/g, '');
      if (/rgba\(130, 130, 130, 0\.62\)/.test(v)) return; // MUI X licence watermark (removed by the licence key)
      if (e.tagName.toLowerCase() === 'svg' && /top:\s*-20000px/.test(v)) return; // MUI X Charts' off-screen text-measuring element (invisible, sized by the charts engine)
      // DataGrid virtualisation measures the layout in JS and writes px geometry inline. Stylesheet px inside the grid is still checked above.
      if (e.closest('.MuiDataGrid-root')) { if (big(v)) gridInline++; return; }
      if (big(v)) out.push(`inline <${e.tagName.toLowerCase()} class="${String(e.className?.baseVal ?? e.className).slice(0, 40)}"> ${v.slice(0, 80)}`); });
    const text = document.body.innerText; for (const m of text.matchAll(/[^\n]{0,30}\b(\d+(?:\.\d+)?)px\b[^\n]{0,20}/g)) if (+m[1] > 1) out.push(`text: "${m[0].trim()}"`);
    return { out, gridInline }; });
  gridGeom += hits.gridInline;
  for (const h of hits.out) { if (!found.has(h)) found.set(h, r); }
}
await b.close();
console.log(`units: ${gridGeom} DataGrid runtime geometry values exempt (inline, measured by virtualisation)`);
for (const [h, r] of found) console.log('PX', r, '|', h);
console.log(`units: ${found.size} px values found across ${new Set(routes).size} pages`);
process.exit(found.size ? 1 : 0);
