/** axe on open popups (select menus, calendars, time list): node tests/a11y-popups.mjs <html> */
import { site } from './site.mjs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
import path from 'path';
const file = process.argv[2];
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 } }); const p = await ctx.newPage();
const cases = [['c-status-menu-button', null, '.lds-menu-paper', '.dk-play__preview .lds-status-btn'], ['c-inline-message', null, '.lds-inline-msg__pop', '.dk-play__preview .lds-inline-msg'], ['c-dropdown-menu', 'Header', '.lds-menu-paper', '.dk-play__preview button'], ['c-split-button', null, '.lds-menu-paper', '.dk-play__preview .MuiButtonGroup-lastButton'], ['c-select', null, '.lds-menu'], ['c-select', 'Multi', '.lds-menu'], ['c-date-picker', null, '.MuiPickerPopper-root'], ['c-date-range-picker', 'Presets', '.MuiPickerPopper-root'], ['c-time-picker', null, '.MuiPickerPopper-root']];
let bad = 0;
for (const [route, toggle, pop, trig = '.dk-play__preview .lds-fieldbox'] of cases) {
  await p.goto(site(file) + '#' + route); await p.waitForTimeout(600);
  if (toggle) await p.locator('.dk-ctl', { hasText: toggle }).locator('input').check();
  await p.locator(trig).first().click(); await p.waitForSelector(pop); await p.waitForTimeout(300);
  const res = await new AxeBuilder({ page: p }).include(pop).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  // Known, reported separately: brand-blue #2970ff (pending decision) and the MUI X watermark (gone once the licence key is set).
  const isWatermark = n => /rgba\(130, 130, 130, 0\.62\)/.test(n.html);
  const known = res.violations.filter(x => x.id === 'color-contrast' && x.nodes.every(n => isWatermark(n) || (n.any || []).some(c => /^#2970ff$/i.test(c.data?.fgColor || '') || /^#2970ff$/i.test(c.data?.bgColor || ''))));
  if (known.some(x => x.nodes.some(isWatermark))) console.log('KNOWN', route, 'MUI X licence watermark');
  const v = res.violations.filter(x => ['serious', 'critical'].includes(x.impact) && !known.includes(x));
  v.forEach(x => console.log('A11Y', route, toggle || '', x.impact, x.id, '-', x.help, '|', x.nodes.slice(0, 2).map(n => n.html.slice(0, 120)).join(' ; ')));
  if (known.length) console.log('KNOWN', route, 'brand-blue contrast on selected/today');
  bad += v.length;
}
await b.close(); console.log(`a11y popups: ${cases.length} popups, ${bad} serious/critical violations`); process.exit(bad ? 1 : 0);
