import React, { useMemo, useState } from 'react';
import MuiButton from '@mui/material/Button';
import MuiCheckbox from '@mui/material/Checkbox';
import MuiSwitch from '@mui/material/Switch';
import MuiChip from '@mui/material/Chip';
import MuiTextField from '@mui/material/TextField';
import * as UI from '../../../packages/ui/src';
import { tokens, tokenNames, cssVar, TokenGroup } from '../../../packages/tokens/src/tokens';
import { CATALOG, LEVELS, Level } from './catalog';
import { byId } from './registry';
import { modelById } from './models';
import { ModelPage } from './doc-kit/page';
import type { ComponentDoc, Example } from './registry/types';
import { CodeBlock, CopyChip, go, useCopy, highlight } from './shared';
import { SpecInspector, useSpecsFor } from './spec';
import { snippet } from './registry/jsx';
import api from './generated/api.json';
import specs from './generated/specs.json';
import muiMap from './generated/mui-map.json';

type ApiProp = { name: string; type: string; optional: boolean; doc: string; default?: string };
const API = api as Record<string, { doc: string; props: ApiProp[] }>;
type SpecCheck = { spec: string; state: string; target?: string; expect: Record<string, string> };
const SPECS = (specs as unknown as { components: Record<string, { mui: string; checks: SpecCheck[] }> }).components;
const MUIMAP = (muiMap as { components: Array<{ name: string; route: string; mui: string; expose: string[]; lock: string[] }> }).components;

const Title = ({ eyebrow, t, d, children }: { eyebrow?: string; t: string; d?: React.ReactNode; children?: React.ReactNode }) =>
  <header className="ds-title">{eyebrow && <div className="ds-title__eyebrow">{eyebrow}</div>}<h1>{t}</h1>{d && <p>{d}</p>}{children}</header>;

/** Docs-only callout until SectionMessage ships in batch 3. */
const Callout = ({ tone = 'information', title, children }: { tone?: 'information' | 'warning'; title: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', gap: '1rem', padding: '1rem', borderRadius: '0.75rem', border: '1px solid', borderColor: `var(--lds-color-border-${tone})`, background: `var(--lds-color-background-${tone})`, color: `var(--lds-color-text-${tone})`, margin: '1rem 0' }}>
    <UI.FeaturedIcon icon={tone === 'warning' ? 'alert-triangle' : 'info'} tone={tone} /><div><div style={{ fontWeight: 600 }}>{title}</div><div style={{ fontWeight: 500, marginTop: '0.25rem' }}>{children}</div></div>
  </div>);
/** Docs-only tab strip until Tabs ships in batch 3. */
export const DocTabs = ({ items, value, onChange, label }: { items: Array<{ id: string; label: string; count?: number }>; value: string; onChange: (id: string) => void; label: string }) => (
  <div role="tablist" aria-label={label} style={{ display: 'flex', gap: '0.25rem', borderBottom: '1px solid var(--lds-color-border)', flexWrap: 'wrap' }}>
    {items.map(t => <UI.Button key={t.id} hierarchy="tertiary-gray" size="sm" role="tab" aria-selected={t.id === value} onClick={() => onChange(t.id)}
      style={t.id === value ? { color: 'var(--lds-color-text-selected)', boxShadow: 'inset 0 -0.125rem 0 var(--lds-color-background-brand-bold)', borderRadius: 0 } : { borderRadius: 0 }}>{t.label}{t.count != null && <UI.Badge shape="square" variant={t.id === value ? 'bold' : 'subtle'} color={t.id === value ? 'information' : 'neutral'} size="sm">{t.count}</UI.Badge>}</UI.Button>)}
  </div>);

/* ------------------------------------------------------------------ Home */
export function Home() {
  const ready = CATALOG.filter(c => c.status === 'ready').length;
  return <>
    <Title t="Lumber Design System v2" d="One source for every Lumber screen: tokens, an MUI theme, components in atomic layers, and patterns rebuilt from the real product flows. Designers, developers and Claude all build from this, and nothing else." />
    <Callout title="Checkpoint 1 of 2: foundation and atoms">
      This build contains the foundation (tokens, MUI theme, provider, primitives, icons) and {ready} atoms. Molecules, organisms, templates and patterns follow after your review.
    </Callout>
    <h2 className="ds-h2">Layers</h2>
    <div className="ds-tiles">
      <a className="ds-tile" href="/foundations/tokens"><span className="ds-tile__name">Foundations</span><span className="ds-tile__desc">Tokens, colour, type, spacing, elevation, radius, the MUI theme.</span></a>
      {LEVELS.map(([lv, name, d]) => { const n = CATALOG.filter(c => c.level === lv); const r = n.filter(c => c.status === 'ready').length;
        return <a key={lv} className="ds-tile" href={`/${lv}s`}><span className="ds-tile__name">{name}<UI.Badge size="sm" color={r === n.length ? 'success' : r ? 'information' : 'neutral'}>{r ? `${r} of ${n.length} ready` : `${n.length} planned`}</UI.Badge></span><span className="ds-tile__desc">{d}</span></a>; })}
    </div>
    <h2 className="ds-h2">Why v2</h2>
    <ul className="ds-ul">
      <li>The product grew many near-identical buttons, tables and modals because screens were regenerated from screenshots. v2 gives every element one implementation, and a guardrail kit that makes Claude use it.</li>
      <li>Built on MUI, the stack the product already uses. The Lumber theme also restyles existing MUI components, so migration is gradual.</li>
      <li>Values are frozen in spec files and checked by tests at 1920×1080. Docs read the same files, so they cannot drift.</li>
    </ul>
  </>;
}

/* ------------------------------------------------------------------ Get started */
export function GetStarted() {
  return <>
    <Title eyebrow="Get started" t="Install and set up" d="Three steps for developers. The same steps apply when Claude builds a screen." />
    <h2 className="ds-h2">1. Install</h2>
    <p className="ds-p">The packages live in GitHub Packages, the Lumberfi organisation's private npm registry. Point the @lumberfi scope at it once per repo, with a GitHub token that can read packages (<code>read:packages</code>) in <code>NPM_TOKEN</code>. CI uses the workflow's <code>GITHUB_TOKEN</code>.</p>
    <CodeBlock label=".npmrc" code={`@lumberfi:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=\${NPM_TOKEN}`} />
    <CodeBlock label="terminal" code={`npm install @lumberfi/ui \\\n  @mui/material@^9 @mui/system@^9 @emotion/react @emotion/styled \\\n  @mui/x-data-grid-premium@^9 @mui/x-date-pickers-pro@^9 @mui/x-charts-premium@^9 @mui/x-tree-view-pro@^9 @mui/x-license@^9`} />
    <p className="ds-p"><code>@lumberfi/ui</code> includes the theme and tokens. Install <code>@lumberfi/tokens</code> on its own only for non-React work (CSS variables, Figma variables). Versions follow semver; see <a href="/whats-new">What's new</a> before upgrading a major version.</p>
    <h2 className="ds-h2">2. Wrap the app once</h2>
    <CodeBlock label="main.tsx" code={`import { LumberProvider } from '@lumberfi/ui';\n\ncreateRoot(root).render(\n  <LumberProvider muiXLicenseKey={import.meta.env.VITE_MUI_X_LICENSE}>\n    <App />\n  </LumberProvider>\n);`} />
    <p className="ds-p">LumberProvider injects the tokens as CSS variables, the Lumber MUI theme, CssBaseline and the date adapter. No CSS import is needed.</p>
    <p className="ds-p">Dense screens (reports, data entry) can switch every control at once with <code>density="compact"</code>: buttons, fields and selects default to sm and tables to compact rows. Sizes passed explicitly still win.</p>
    <CodeBlock label="ReportsApp.tsx" code={`<LumberProvider muiXLicenseKey={key} density="compact">\n  <ReportsApp />\n</LumberProvider>`} />
    <h2 className="ds-h2">3. Build only from @lumberfi/ui</h2>
    <CodeBlock label="PayrollActions.tsx" code={`import { ButtonGroup, Button } from '@lumberfi/ui';\n\nexport function PayrollActions() {\n  return (\n    <ButtonGroup>\n      <Button hierarchy="secondary-gray">Save Draft</Button>\n      <Button>Submit Payroll</Button>\n    </ButtonGroup>\n  );\n}`} />
    <Callout tone="warning" title="Rules">Never import from @mui/* in product code, never pass sx or styled() with colours or sizes, and never create a component that exists here. If nothing fits, request a component: it is specified, built and published here first.</Callout>
    <h2 className="ds-h2">Migrating existing MUI screens</h2>
    <p className="ds-p">Installing LumberProvider restyles the MUI components already in the product: contained buttons become Lumber primary, outlined secondary buttons become Lumber secondary, and checkboxes, switches and tooltips take the Lumber look. Replace them with @lumberfi/ui imports screen by screen. See <a href="/foundations/mui-theme">MUI theme</a>.</p>
  </>;
}

/* ------------------------------------------------------------------ Foundations */
const GROUPS: Array<[TokenGroup, string, string]> = [
  ['color', 'Colour', 'Semantic colours. Components use these names, never raw hex. Slate neutrals, Lumber blue brand.'],
  ['font', 'Typography', 'Inter at −0.02em. Composite text styles (heading, body, metric) first; then the size, weight, line-height and letter-spacing scales they are built from, for places a composite does not fit.'],
  ['space', 'Spacing', 'Spacing and dimension scale named in hundredths of the 0.5rem base (space.100 = 0.5rem). Odd steps (0375, 0625, 0875…) are a standard step minus a 1px border, so bordered and borderless items line up.'],
  ['radius', 'Radius', 'Controls 0.5rem, cards and overlays 0.75rem, pills full.'],
  ['elevation', 'Elevation', 'Surfaces and the shadow ramp: xs on controls, raised on cards, lg on overlays.'],
  ['size', 'Sizes', 'Control, field, row, modal and panel sizes.'],
  ['motion', 'Motion', 'Durations and easings.'], ['layer', 'Layers', 'Stacking order.'], ['breakpoint', 'Breakpoints', 'Container widths for responsive props.'],
  ['component', 'Component', 'Geometry that belongs to one component and to no scale (calendar cell, cheque layout, picker width). Change it here, never in the theme. Every value in the theme and components is a token; npm test fails on a raw value.'],
];
export function Foundations() {
  const [g, setG] = useState<TokenGroup>('color');
  const names = g === 'space' ? tokenNames(g).sort((a, b) => parseFloat(tokens[a].value) - parseFloat(tokens[b].value)) : tokenNames(g);
  const preview = (n: string, v: string) => {
    if (g === 'color') return <span className="ds-swatch-dot" style={{ background: v, width: '1.75rem', height: '1.75rem', borderRadius: '0.375rem', border: '1px solid var(--lds-color-border)' }} />;
    if (g === 'font' && n.includes('.heading') || n.startsWith('font.body') || n.startsWith('font.metric')) return <span style={{ font: v, letterSpacing: '-0.02em' }}>Payroll</span>;
    if (g === 'space') return <span style={{ display: 'inline-block', height: '0.75rem', width: v, background: 'var(--lds-color-background-brand-bold)', borderRadius: '0.125rem' }} />;
    if (g === 'radius') return <span style={{ display: 'inline-block', width: '2.5rem', height: '1.75rem', border: '0.125rem solid var(--lds-color-border-selected)', borderRadius: v, background: 'var(--lds-color-background-brand-subtlest)' }} />;
    if (g === 'elevation' && n.includes('shadow')) return <span style={{ display: 'inline-block', width: '3.5rem', height: '2rem', borderRadius: '0.5rem', background: '#fff', boxShadow: v }} />;
    return null;
  };
  return <>
    <Title eyebrow="Foundations" t="Design tokens" d="Every visual decision as a named token. Tokens generate the CSS variables, the MUI theme and the Figma variables, so the three cannot disagree." />
    <DocTabs label="Token group" value={g} onChange={v => setG(v as TokenGroup)} items={GROUPS.map(([id, label]) => ({ id, label, count: tokenNames(id).length }))} />
    <p className="ds-p" style={{ marginTop: '1rem' }}>{GROUPS.find(x => x[0] === g)![2]}</p>
    <div className="ds-boxed"><table className="ds-table"><thead><tr><th style={{ width: '7.5rem' }}>Preview</th><th>Token</th><th>CSS variable</th><th>Value</th><th>Use</th></tr></thead>
      <tbody>{names.map(n => <tr key={n}><td>{preview(n, tokens[n].value)}</td><td><CopyChip text={n} /></td><td className="ds-mono ds-small">{cssVar(n)}</td><td className="ds-mono ds-small" style={{ maxWidth: '16.25rem', wordBreak: 'break-word' }}>{tokens[n].value}</td><td className="ds-muted">{tokens[n].description}</td></tr>)}</tbody></table></div>
  </>;
}

/* ------------------------------------------------------------------ Iconography */
export function Iconography() {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('all'); const [copied, setCopied] = useState<string | null>(null); const [, copy] = useCopy();
  const cats = useMemo(() => Array.from(new Set(UI.iconNames.map(UI.iconCategory))).sort(), []);
  const s = q.trim().toLowerCase();
  const names = UI.iconNames.filter(n => n.includes(s) && (cat === 'all' || UI.iconCategory(n) === cat));
  const groups = (cat === 'all' ? cats : [cat]).map(c => [c, names.filter(n => UI.iconCategory(n) === c)] as const).filter(([, l]) => l.length);
  const pick = (n: string) => { copy(`<Icon name="${n}" />`); setCopied(n); setTimeout(() => setCopied(c => (c === n ? null : c)), 1400); };
  const aliases = Object.entries(UI.ICON_ALIASES);
  const iconApi = API['IconProps'];
  return <>
    <Title eyebrow="Foundations" t="Iconography" d={`The Lumber icon set: all ${UI.iconNames.length} icons from Figma LDS, on a 1.5rem grid with 0.125rem round strokes. Names match Figma. Select an icon to copy its code.`} />
    <h2 className="ds-h2">Usage</h2>
    <ul className="ds-ul">
      <li>1rem inline with text, 1.25rem in buttons and fields, 1.5rem standalone.</li>
      <li>Icons inherit the text colour (currentColor). Colour them with text or icon tokens, never a fill.</li>
      <li>Only this set. Never import from @mui/icons-material or another icon library.</li>
      <li>Edit is <code className="ds-mono">edit-01</code>; every date field carries <code className="ds-mono">calendar</code>; removing a list item uses <code className="ds-mono">trash-01</code>, removing a tag uses <code className="ds-mono">x-close</code>.</li>
      <li>An icon that carries meaning on its own needs a label (icon buttons always have one).</li>
    </ul>
    <CodeBlock label="tsx" code={`import { Icon } from '@lumberfi/ui';

<Icon name="calendar" size={20} />
<Icon name="alert-triangle" size={16} label="Warning" />`} />
    <h2 className="ds-h2">Library</h2>
    <div className="ds-row" style={{ marginBottom: '1rem', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <label className="lds-visually-hidden" htmlFor="icon-search">Search icons</label>
      <div style={{ width: '20rem' }}><UI.SearchField id="icon-search" aria-label="Search icons" placeholder="Search icons" value={q} onChange={v => setQ(v)} /></div>
      <div style={{ width: '16.25rem' }}><UI.Select id="icon-cat" aria-label="Category" size="sm" value={cat} onChange={v => setCat(v)}
        options={[{ value: 'all', label: `All categories (${UI.iconNames.length})` }, ...cats.map(c => ({ value: c, label: c, meta: String(UI.iconNames.filter(n => UI.iconCategory(n) === c).length) }))]} /></div>
      <span className="ds-small" aria-live="polite">{names.length} {names.length === 1 ? 'icon' : 'icons'}</span>
    </div>
    {names.length === 0 && <p className="ds-p">No icons match “{q}”. Try a shorter word, such as “user” or “arrow”.</p>}
    {groups.map(([c, list]) => <section key={c}><h3 className="ds-h3">{c} <span className="ds-small">{list.length}</span></h3>
      <div className="ds-icon-grid">{list.map(n => <button key={n} type="button" className="ds-icon-cell" title={`Copy <Icon name="${n}" />`} onClick={() => pick(n)}><UI.Icon name={n} size={24} /><span>{copied === n ? 'Copied' : n}</span></button>)}</div></section>)}
    <h2 className="ds-h2">Short names</h2>
    <p className="ds-p">Short aliases kept from earlier code. Each maps to a Figma icon; prefer the Figma name in new code.</p>
    <div className="ds-boxed"><table className="ds-table"><thead><tr><th style={{ width: '3.75rem' }}></th><th>Alias</th><th>Figma icon</th></tr></thead>
      <tbody>{aliases.map(([a, f]) => <tr key={a}><td><UI.Icon name={a as UI.IconName} size={20} /></td><td className="ds-mono">{a}</td><td className="ds-mono">{f}</td></tr>)}</tbody></table></div>
    {iconApi && <><h2 className="ds-h2">Props</h2><div className="ds-boxed"><table className="ds-table"><thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
      <tbody>{iconApi.props.map(p => <tr key={p.name}><td><code>{p.name}</code>{!p.optional && <span style={{ color: 'var(--lds-color-icon-danger)' }}> *</span>}</td><td><code style={{ color: 'var(--lds-color-text-selected)', wordBreak: 'break-word' }}>{p.type.length > 80 ? 'IconName (' + UI.iconNames.length + ' names)' : p.type}</code></td><td><code>{p.default ?? ''}</code></td><td className="ds-muted">{p.doc}</td></tr>)}</tbody></table></div></>}
  </>;
}

/* ------------------------------------------------------------------ MUI theme */
export function ThemePage() {
  return <>
    <Title eyebrow="Foundations" t="MUI theme" d="createLumberTheme() turns the tokens into an MUI theme. It styles MUI's own variants as well as the Lumber wrappers, so screens still using raw MUI pick up the Lumber look as soon as LumberProvider is mounted." />
    <h2 className="ds-h2">Raw MUI under the Lumber theme</h2>
    <p className="ds-p">These are plain @mui/material components with no Lumber code: the theme alone restyles them. This is the migration path for existing screens.</p>
    <div className="ds-example"><div className="ds-example__stage"><UI.Stack space="space.200">
      <UI.Inline space="space.150" alignBlock="center" shouldWrap><MuiButton variant="contained">contained</MuiButton><MuiButton variant="outlined" color="secondary">outlined secondary</MuiButton><MuiButton variant="outlined">outlined</MuiButton><MuiButton variant="text" color="secondary">text secondary</MuiButton><MuiButton variant="contained" color="error">contained error</MuiButton><MuiButton variant="contained" size="small">small</MuiButton><MuiButton variant="contained" size="large">large</MuiButton></UI.Inline>
      <UI.Inline space="space.200" alignBlock="center" shouldWrap><MuiCheckbox defaultChecked slotProps={{ input: { 'aria-label': 'Raw MUI checkbox' } as object }} /><MuiSwitch defaultChecked slotProps={{ input: { 'aria-label': 'Raw MUI switch' } as object }} /><MuiChip label="Chip" data-lds-appearance="success" data-lds-size="medium" /></UI.Inline>
    </UI.Stack></div></div>
    <h2 className="ds-h2">Mapping</h2>
    <div className="ds-boxed"><table className="ds-table"><thead><tr><th>Lumber</th><th>MUI</th></tr></thead><tbody>
      {[['Button primary', 'variant="contained" color="primary"'], ['Button secondary', 'variant="outlined" color="secondary"'], ['Button tertiary', 'variant="outlined" color="primary"'], ['Button subtle', 'variant="text" color="secondary"'], ['Button danger', 'variant="contained" color="error"'], ['Button sizes sm / md / lg', 'size small / medium / large (xs via data-lds-size)'], ['Palette', 'primary #2970ff, secondary slate 700, error #d92d20, text #111927, divider #e3e8ef'], ['Typography', 'Inter, 0.875rem base, −0.02em, h1 1.875rem … h6 0.875rem, button 14/600 no uppercase'], ['Shape and shadows', 'radius 0.5rem; shadows[1] xs, [2] sm, [3] raised, [4] md, [5] overlay, [6+] lg'], ['Ripple', 'disabled everywhere (Lumber uses colour states)']].map(r => <tr key={r[0]}><td>{r[0]}</td><td className="ds-mono ds-small">{r[1]}</td></tr>)}
    </tbody></table></div>
    <h2 className="ds-h2">Not themed: MUI TextField</h2>
    <p className="ds-p">MUI's floating-label TextField does not match Lumber fields (label above, 2.5rem). The Lumber Text field (batch 3) replaces it; until then it keeps MUI's look:</p>
    <div className="ds-example"><div className="ds-example__stage"><MuiTextField label="Pay group" size="small" /></div></div>
  </>;
}

/* ------------------------------------------------------------------ Level overview */
export function LevelPage({ level }: { level: Level }) {
  const [, name, d] = LEVELS.find(l => l[0] === level)!;
  const items = CATALOG.filter(c => c.level === level);
  const flows = Array.from(new Set(items.map(i => i.flow).filter(Boolean))) as string[];
  const tiles = (list: typeof items) => <div className="ds-tiles">{list.map(c => (
    <a key={c.id} href={`/components/${c.id}`} className="ds-tile">
      <span className="ds-tile__name">{c.name}<UI.Badge size="sm" color={c.status === 'ready' ? 'success' : 'neutral'}>{c.status === 'ready' ? 'Ready' : `Batch ${c.batch}`}</UI.Badge></span>
      <span className="ds-tile__desc">{modelById(c.id)?.description || byId(c.id)?.description || `MUI: ${c.mui}`}</span>
    </a>))}</div>;
  return <>
    <Title t={name} d={d} />
    {flows.length ? flows.map(f => <section key={f}><h2 className="ds-h2">{f}</h2>{tiles(items.filter(i => i.flow === f))}</section>) : tiles(items)}
  </>;
}

/* ------------------------------------------------------------------ Component page */
class Boundary extends React.Component<{ children: React.ReactNode }, { err: string | null }> {
  state = { err: null as string | null };
  static getDerivedStateFromError(e: Error) { return { err: e.message }; }
  render() { return this.state.err ? <p className="ds-err">Example failed to render: {this.state.err}</p> : this.props.children; }
}
function exampleCode(ex: Example) { if (ex.code) return ex.code; try { return snippet(ex.render() as React.ReactElement); } catch { return '// see source'; } }

function ExampleCard({ ex }: { ex: Example }) {
  const [show, setShow] = useState(false); const [done, copy] = useCopy(); const code = useMemo(() => exampleCode(ex), [ex]);
  return <section className="ds-example" id={`ex-${ex.id}`}>
    <div className="ds-example__head"><div><h3>{ex.title}</h3>{ex.description && <p>{ex.description}</p>}</div></div>
    <div className={'ds-example__stage' + (ex.wide ? ' is-wide' : '')}><Boundary>{ex.render()}</Boundary></div>
    <div className="ds-example__bar">
      <UI.Button size="sm" hierarchy="tertiary-gray" leadingIcon="code" aria-expanded={show} onClick={() => setShow(s => !s)}>{show ? 'Hide code' : 'Show code'}</UI.Button>
      <UI.Button size="sm" hierarchy="tertiary-gray" leadingIcon={done ? 'check' : 'copy'} onClick={() => copy(code)}>{done ? 'Copied' : 'Copy code'}</UI.Button>
    </div>
    {show && <CodeBlock label="tsx" code={code} maxHeight={30} />}
  </section>;
}

function CodeTab({ doc }: { doc: ComponentDoc }) {
  const mm = MUIMAP.find(m => m.name.toLowerCase().startsWith(doc.name.toLowerCase().split(' ')[0]));
  return <>
    <h2 className="ds-h2">Import</h2>
    <CodeBlock label="tsx" code={`import { ${doc.exports.filter(e => /^[A-Z]/.test(e) && e !== 'STATUS').join(', ')} } from '@lumberfi/ui';`} />
    {mm && <><h2 className="ds-h2">MUI base</h2>
      <div className="ds-boxed"><table className="ds-table"><tbody>
        <tr><th style={{ width: '10rem' }}>Built on</th><td className="ds-mono">{mm.mui}</td></tr>
        <tr><th>Exposed</th><td className="ds-small">{mm.expose.join(' · ')}</td></tr>
        <tr><th>Locked</th><td className="ds-small">{mm.lock.length ? mm.lock.join(' · ') : '—'}<div className="ds-muted" style={{ marginTop: '0.25rem' }}>Locked props are set by the wrapper and cannot be passed. This is what keeps every instance identical.</div></td></tr>
      </tbody></table></div></>}
    <h2 className="ds-h2">Props</h2>
    <p className="ds-p">Extracted from the TypeScript source at build time.</p>
    {doc.api.filter(n => API[n]).map(n => <div key={n} style={{ marginBottom: '1.5rem' }}>
      <h3 className="ds-h3"><code className="ds-mono">{n}</code></h3>{API[n].doc && <p className="ds-p">{API[n].doc}</p>}
      <div className="ds-boxed"><table className="ds-table"><thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
        <tbody>{API[n].props.map(p => <tr key={p.name}><td><code>{p.name}</code>{!p.optional && <span style={{ color: 'var(--lds-color-icon-danger)' }}> *</span>}</td><td><code style={{ color: 'var(--lds-color-text-selected)', wordBreak: 'break-word' }}>{p.type}</code></td><td><code>{p.default ?? ''}</code></td><td className="ds-muted">{p.doc}</td></tr>)}</tbody></table></div>
    </div>)}
  </>;
}

function UsageTab({ doc }: { doc: ComponentDoc }) {
  const u = doc.usage;
  return <div>
    <h2 className="ds-h2">Anatomy</h2><ol className="ds-anatomy">{u.anatomy.map(([a, b]) => <li key={a}><span><b>{a}</b>{b && <span className="ds-muted">: {b}</span>}</span></li>)}</ol>
    <h2 className="ds-h2">When to use</h2><ul className="ds-ul">{u.when.map(x => <li key={x}>{x}</li>)}</ul>
    {u.whenNot?.length ? <><h3 className="ds-h3">When not to use</h3><ul className="ds-ul">{u.whenNot.map(x => <li key={x}>{x}</li>)}</ul></> : null}
    <h2 className="ds-h2">Do and don’t</h2>
    <div className="ds-dodont">
      <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>{u.dos.map(d => <div key={d.text} className="ds-dd ds-dd--do">{d.render && <div className="ds-dd__stage">{d.render()}</div>}<div className="ds-dd__label"><b>Do</b><span>{d.text}</span></div></div>)}</div>
      <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>{u.donts.map(d => <div key={d.text} className="ds-dd ds-dd--dont">{d.render && <div className="ds-dd__stage">{d.render()}</div>}<div className="ds-dd__label"><b>Don’t</b><span>{d.text}</span></div></div>)}</div>
    </div>
    <h2 className="ds-h2">Accessibility</h2><ul className="ds-ul">{u.accessibility.map(x => <li key={x}>{x}</li>)}</ul>
    <h2 className="ds-h2">Seen in</h2><div className="ds-row">{doc.origin.map(o => <span key={o} className="ds-tag">{o}</span>)}</div>
  </div>;
}

function SpecsTab({ doc }: { doc: ComponentDoc }) {
  const frozen = SPECS[doc.id]; const cases = useSpecsFor(doc.specs, doc.examples[0]?.render);
  return <>
    {frozen && <><h2 className="ds-h2">Frozen values</h2>
      <p className="ds-p">These values are the contract. The conformance test renders each case at 1920×1080 and compares computed styles; a build with any mismatch fails.</p>
      <div className="ds-boxed"><table className="ds-table"><thead><tr><th>Case</th><th>State</th><th>Property</th><th>Value</th></tr></thead>
        <tbody>{frozen.checks.flatMap((c, i) => Object.entries(c.expect).map(([k, v], j) => <tr key={`${i}-${k}`}>{j === 0 && <><td rowSpan={Object.keys(c.expect).length} className="ds-mono ds-small">{c.spec}{c.target ? ` ${c.target}` : ''}</td><td rowSpan={Object.keys(c.expect).length}>{c.state}</td></>}<td className="ds-mono ds-small">{k}</td><td className="ds-mono ds-small">{v.replace(/^~/, 'contains ')}</td></tr>))}</tbody></table></div></>}
    <h2 className="ds-h2">Inspector</h2>
    {cases.map(s => <SpecInspector key={s.title} spec={s} />)}
  </>;
}

function PlannedPage({ id }: { id: string }) {
  const c = CATALOG.find(x => x.id === id)!; const mm = MUIMAP.find(m => m.name.toLowerCase().startsWith(c.name.toLowerCase().split(' ')[0]));
  return <>
    <Title eyebrow={LEVELS.find(l => l[0] === c.level)![1]} t={c.name} d={`Scheduled for batch ${c.batch}. Specified from the prototype inventory; built after the foundation checkpoint.`}><div className="ds-title__meta"><UI.Badge size="sm">Planned</UI.Badge><span className="ds-tag">MUI: {c.mui}</span></div></Title>
    {mm && <div className="ds-boxed"><table className="ds-table"><tbody><tr><th style={{ width: '10rem' }}>Will expose</th><td className="ds-small">{mm.expose.join(' · ')}</td></tr><tr><th>Will lock</th><td className="ds-small">{mm.lock.join(' · ') || '—'}</td></tr></tbody></table></div>}
  </>;
}

const TABS = [{ id: 'examples', label: 'Examples' }, { id: 'code', label: 'Code' }, { id: 'usage', label: 'Usage' }, { id: 'specs', label: 'Specs' }];
export function ComponentPage({ route }: { route: string }) {
  const [id, tabParam] = route.slice(2).split('--');
  const model = modelById(id);
  if (model) return <ModelPage model={model} />;
  const doc = byId(id);
  if (!doc) return CATALOG.some(c => c.id === id) ? <PlannedPage id={id} /> : <p>Not found.</p>;
  const tab = TABS.some(t => t.id === tabParam) ? tabParam : 'examples';
  return <>
    <Title eyebrow={doc.category} t={doc.name} d={doc.description}><div className="ds-title__meta"><UI.Badge size="sm" color="information">Beta</UI.Badge><span className="ds-tag">v{doc.version}</span>{doc.exports.slice(0, 5).map(e => <CopyChip key={e} text={e} />)}</div></Title>
    <div className="ds-tabs-sticky"><DocTabs label="Component documentation" value={tab} onChange={t => go(`c-${doc.id}--${t}`)} items={TABS} /></div>
    <div style={{ marginTop: '2rem' }}>
      {tab === 'examples' && doc.examples.map(ex => <ExampleCard key={ex.id} ex={ex} />)}
      {tab === 'code' && <CodeTab doc={doc} />}
      {tab === 'usage' && <UsageTab doc={doc} />}
      {tab === 'specs' && <SpecsTab doc={doc} />}
    </div>
  </>;
}

export { highlight };

/* ------------------------------------------------------------------ What's new */
import changelog from '../../../packages/ui/CHANGELOG.md?raw';
/** Release notes: the @lumberfi/ui CHANGELOG that Changesets writes on every release. */
export function WhatsNew() {
  const blocks: React.ReactNode[] = []; let list: string[] = [];
  const flush = () => { if (list.length) blocks.push(<ul key={blocks.length} className="ds-ul">{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>); list = []; };
  const inline = (t: string) => t.split(/(`[^`]+`)/).map((p, i) => p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code> : p);
  for (const line of changelog.split('\n').slice(1)) {
    if (line.startsWith('## ')) { flush(); blocks.push(<h2 key={blocks.length} className="ds-h2">{line.slice(3)}</h2>); }
    else if (line.startsWith('### ')) { flush(); blocks.push(<h3 key={blocks.length} className="ds-h3">{line.slice(4)}</h3>); }
    else if (line.startsWith('- ')) list.push(line.slice(2));
    else if (line.trim()) { flush(); blocks.push(<p key={blocks.length} className="ds-p">{inline(line)}</p>); }
  }
  flush();
  return <><Title eyebrow="Releases" t="What's new" d="Every published version of @lumberfi/ui, newest first. Patch: fixes. Minor: new components, props and tokens. Major: removals and renames: read before upgrading." />{blocks}</>;
}
