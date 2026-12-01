/**
 * Spec conformance at 1920x1080: every check in the components' <folder>.spec.json files (merged into
 * apps/docs/src/generated/specs.json by scripts/gen-index.mjs) against the #fixtures page.
 * Usage: node tests/conformance.mjs <absolute path to built html>
 * Checks support states rest | hover | focus (keyboard). "~x" means "contains x".
 */
import { site } from './site.mjs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import fs from 'fs';
import path from 'path';
const file = process.argv[2];
/** Specs store rem; the browser reports px. "2.25rem" → "36px" (base 16). */
const remToPx = v => typeof v === 'number' ? v : v.replace(/(-?\d*\.?\d+)rem\b/g, (m, n) => `${+(+n * 16).toFixed(3)}px`);
const geoPx = v => typeof v === 'number' ? v : parseFloat(remToPx(v));
const specs = [JSON.parse(fs.readFileSync(new URL('../apps/docs/src/generated/specs.json', import.meta.url)))];
const b = await chromium.launch();
let pass = 0, fail = 0, skipped = 0; const failures = [];
// Checks at rest share one loaded fixtures page (it holds many DataGrids, so reloading per check is slow).
// Checks that interact (hover, click, focus) get a fresh page so no state leaks between them.
const open = async () => { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto(site(file) + '#fixtures'); await p.waitForSelector('[data-spec]'); await p.waitForTimeout(150); return p; };
const restPage = await open();
/** LDS_ONLY=id,id (set by npm test -- --only <folder>) scopes the run to those doc ids. */
const only = process.env.LDS_ONLY ? new Set(process.env.LDS_ONLY.split(',')) : null;
for (const s of specs) for (const [comp, def] of Object.entries(s.components)) for (const c of (only && !only.has(comp) ? [] : def.checks)) {
  const interactive = c.state && c.state !== 'rest';
  const p = interactive ? await open() : restPage;
  const host = p.locator(`[data-spec="${c.spec}"]`);
  const sel = c.target && !c.global ? `[data-spec="${c.spec}"] ${c.target}` : `[data-spec="${c.spec}"] > *`;
  const el = c.global ? null : p.locator(sel).first();
  if (c.state === 'hover') { await (el ?? host).hover(); await p.waitForTimeout(c.global ? 500 : 250); }
  if (c.state === 'click') { await (el ?? host).click(); await p.waitForTimeout(400); }
  if (c.geometry) {
    // Position of one element inside another, in px: catches mis-centred thumbs and boxes.
    const g = await p.evaluate(([h, of, inn]) => { const root = document.querySelector(h); const a = root?.querySelector(of), b = root?.querySelector(inn); if (!a || !b) return null; const A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
      return { top: +(A.top - B.top).toFixed(1), bottom: +(B.bottom - A.bottom).toFixed(1), left: +(A.left - B.left).toFixed(1), right: +(B.right - A.right).toFixed(1) }; }, [`[data-spec="${c.spec}"]`, c.geometry.of, c.geometry.in]);
    for (const [k, expRaw] of Object.entries(c.geometry.expect)) { const exp = geoPx(expRaw); const v = g?.[k]; v === exp ? pass++ : (fail++, failures.push(`${comp} ${c.spec} [${c.state}] ${c.geometry.of} ${k} in ${c.geometry.in}: got ${v}px expected ${exp}px`)); }
    if (interactive) await p.close(); continue;
  }
  if (c.state === 'focus') { const t = await host.locator('button,a,input').first(); await t.focus(); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); await p.waitForTimeout(150); }
  const got = await p.evaluate(([q, keys]) => { const [qs, pseudo] = q.split(/(?=::)/); const e = document.querySelector(qs); if (!e) return null; const cs = getComputedStyle(e, pseudo || null); /* "x::after" reads the pseudo-element */ return Object.fromEntries(keys.map(k => [k, cs.getPropertyValue(k)])); }, [c.global ? c.target : sel, Object.keys(c.expect)]);
  for (const [k, expRaw] of Object.entries(c.expect)) { const exp = remToPx(expRaw);
    const v = got?.[k]; const ok = v != null && (exp.startsWith('~') ? v.includes(exp.slice(1)) : v === exp);
    ok ? pass++ : (fail++, failures.push(`${comp} ${c.spec}${c.target ? ' ' + c.target : ''} [${c.state}] ${k}: got ${v} expected ${exp}`));
  }
  if (interactive) await p.close();
}
await restPage.close();
// Forced state == real state: every hover/focus cell in the docs must look exactly like the real interaction.
{
  const PROPS = ['background-color', 'color', 'border-top-color', 'outline-style', 'outline-color', 'text-decoration-line', 'box-shadow'];
  const p0 = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p0.goto(site(file) + '#fixtures'); await p0.waitForSelector('[data-spec]');
  const equiv = await p0.evaluate(() => window.__LDS_EQUIV || []); await p0.close();
  const snap = (p, id) => p.evaluate(([id, props]) => { const host = document.querySelector(`[data-spec="${id}"]`); if (!host) return null;
    return [...host.querySelectorAll('*')].filter(e => !e.checkVisibility || e.checkVisibility()).slice(0, 40).map(e => { const cs = getComputedStyle(e); return props.map(k => cs.getPropertyValue(k)).join('|'); }); }, [id, PROPS]);
  for (const q of equiv.filter(q => !only || only.has(q.forced.split('--')[0]))) {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    await p.goto(site(file) + '#fixtures'); await p.waitForSelector('[data-spec]'); await p.waitForTimeout(150);
    const forced = await snap(p, q.forced);
    // Interact with the same element that carries the forced state (e.g. the first unselected tab), in the real copy.
    const FOCUSABLE = 'button,a[href],input,textarea,[tabindex="0"],[tabindex="-1"][role]';
    const idx = await p.evaluate(id => { const h = document.querySelector(`[data-spec="${id}"]`); return h ? [...h.querySelectorAll('*')].findIndex(e => e.hasAttribute('data-lds-state')) : -1; }, q.forced);
    const realHost = p.locator(`[data-spec="${q.real}"]`);
    const twin = idx >= 0 ? realHost.locator('*').nth(idx) : ((await realHost.locator('.MuiButtonBase-root').count()) ? realHost.locator('.MuiButtonBase-root').first() : realHost.locator('> *').first());
    if (q.state === 'hover') { await p.mouse.move(1, 1); await twin.hover(); }
    else {
      const isFocusable = await twin.evaluate((e, f) => e.matches(f), FOCUSABLE);
      const t = isFocusable ? twin : twin.locator(FOCUSABLE).first();
      if (!(await t.count())) { skipped++; await p.close(); continue; } /* nothing focusable (e.g. a static tag): no real focus state to compare */
      await p.keyboard.press('Shift'); await t.focus(); /* a key press first, so the browser and MUI treat the focus as keyboard focus */
    }
    await p.waitForTimeout(350);
    const got = await snap(p, q.real);
    const diff = forced && got ? forced.map((v, i) => v === got[i] ? null : `#${i} forced ${v} vs real ${got[i]}`).filter(Boolean) : ['missing fixture'];
    diff.length ? (fail++, failures.push(`equivalence ${q.forced} vs real ${q.state}: ${diff.slice(0, 2).join('; ')}`)) : pass++;
    await p.close();
  }
}
await b.close();
failures.forEach(f => console.log('FAIL', f));
console.log(`conformance: ${pass} passed, ${fail} failed${skipped ? `, ${skipped} focus pairs skipped (nothing focusable)` : ''}`);
process.exit(fail ? 1 : 0);
