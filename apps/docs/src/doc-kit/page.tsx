import React from 'react';
import * as UI from '../../../../packages/ui/src';
import { CodeBlock, CopyChip, remText } from '../shared';
import type { DocModel } from './model';
import { ConfigTable, Playground, SizeTable, StateMatrix } from './sections';
import api from '../generated/api.json';
import muiMap from '../generated/mui-map.json';
import specs from '../../../../specs/atoms.json';
import molSpecs from '../../../../specs/molecules.json';
import orgSpecs from '../../../../specs/organisms.json';

type ApiProp = { name: string; type: string; optional: boolean; doc: string; default?: string };
const API = api as Record<string, { doc: string; props: ApiProp[] }>;
const MUIMAP = (muiMap as { components: Array<{ name: string; mui: string; expose: string[]; lock: string[] }> }).components;
type Check = { spec: string; state: string; target?: string; expect?: Record<string, string>; geometry?: { of: string; in: string; expect: Record<string, number | string> } };
type SpecFile = { components: Record<string, { checks: Check[] }> };
/** Frozen specs for every documented component (atoms and molecules). */
const SPECS = { ...(specs as unknown as SpecFile).components, ...(molSpecs as unknown as SpecFile).components, ...(orgSpecs as unknown as SpecFile).components };

const H2 = ({ id, children, sub }: { id: string; children: React.ReactNode; sub?: React.ReactNode }) => <><h2 className="ds-h2 dk-h2" id={id}>{children}</h2>{sub && <p className="ds-p">{sub}</p>}</>;

export function ModelPage({ model }: { model: DocModel }) {
  const mm = MUIMAP.find(m => m.name.toLowerCase().startsWith(model.name.toLowerCase().split(' ')[0]));
  const frozen = SPECS[model.id];
  const nav: Array<[string, string, boolean]> = [
    ['states', model.matrices.some(m => m.cols.kind === 'state' && m.cols.states.length > 1) ? 'States' : 'Variants', model.matrices.length > 0],
    ['sizes', 'Sizes', !!model.sizes], ['configurations', model.configurations?.title || 'Configurations', !!model.configurations],
    ['playground', 'Playground', true], ['usage', 'Usage', true], ['api', 'API', true], ['specs', 'Specs', !!frozen],
  ];
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  return (
    <div className="dk-page">
      <header className="ds-title">
        <div className="ds-title__eyebrow">{({ atom: 'Atoms', molecule: 'Molecules', organism: 'Organisms' } as const)[model.level]}</div>
        <h1>{model.name}</h1>
        <p>{model.description}</p>
        <div className="ds-title__meta">
          <UI.Badge size="sm" color="information">Beta</UI.Badge>
          <span className="ds-tag">MUI: {model.mui}</span>
          {model.figma && <span className="ds-tag">Figma: {model.figma.page}{model.figma.node ? ` · ${model.figma.node}` : ''}{model.figma.note ? ` · ${model.figma.note}` : ''}</span>}
          {model.exports.filter(e => /^[A-Z]/.test(e) && e !== 'STATUS').map(e => <CopyChip key={e} text={e} />)}
        </div>
      </header>
      <nav className="dk-onpage" aria-label="On this page">{nav.filter(n => n[2]).map(([id, l]) => <a key={id} href={`#${id}`} onClick={go(id)}>{l}</a>)}</nav>

      {model.conflicts?.length ? <div className="dk-conflicts"><b>Figma vs product</b><span className="ds-small">Where Figma and the product prototypes disagree, the product value is used until you decide otherwise.</span>
        <table className="dk-table"><thead><tr><th>Item</th><th>Figma</th><th>Product</th><th>Used</th></tr></thead><tbody>{model.conflicts.map(c => <tr key={c.item}><th scope="row">{c.item}</th><td>{c.figma}</td><td>{c.product}</td><td><b>{c.kept}</b></td></tr>)}</tbody></table></div> : null}

      {model.matrices.length > 0 && <><H2 id="states">{nav[0][1]}</H2>{model.matrices.map(m => <StateMatrix key={m.id} model={model} m={m} />)}</>}
      {model.sizes && <><H2 id="sizes" sub="Every size, measured live from the rendered component.">Sizes</H2><SizeTable model={model} /></>}
      {model.configurations && <><H2 id="configurations">{model.configurations.title}</H2><ConfigTable model={model} /></>}
      <H2 id="playground" sub="Choose any combination of props and state. The code below updates as you change the controls.">Playground</H2>
      <Playground model={model} />

      <H2 id="usage">Usage</H2>
      <div className="dk-usage">
        <div><h3 className="dk-h3">Anatomy</h3><ol className="ds-anatomy">{model.usage.anatomy.map(([a, b]) => <li key={a}><span><b>{a}</b>{b && <span className="ds-muted">: {b}</span>}</span></li>)}</ol>
          <h3 className="dk-h3">When to use</h3><ul className="ds-ul">{model.usage.when.map(x => <li key={x}>{x}</li>)}</ul>
          {model.usage.whenNot?.length ? <><h3 className="dk-h3">When not to use</h3><ul className="ds-ul">{model.usage.whenNot.map(x => <li key={x}>{x}</li>)}</ul></> : null}</div>
        <div><div className="dk-do"><b>Do</b><ul>{model.usage.dos.map(x => <li key={x}>{x}</li>)}</ul></div>
          <div className="dk-dont"><b>Don’t</b><ul>{model.usage.donts.map(x => <li key={x}>{x}</li>)}</ul></div>
          <h3 className="dk-h3">Accessibility</h3><ul className="ds-ul">{model.usage.accessibility.map(x => <li key={x}>{x}</li>)}</ul></div>
      </div>

      <H2 id="api">API</H2>
      <CodeBlock label="tsx" code={`import { ${model.exports.filter(e => /^[A-Z]/.test(e) && e !== 'STATUS').join(', ')} } from '@lumberfi/ui';`} />
      {mm && <div className="ds-boxed" style={{ margin: '1rem 0' }}><table className="ds-table"><tbody>
        <tr><th style={{ width: '10rem' }}>Built on</th><td className="ds-mono">{mm.mui}</td></tr>
        <tr><th>Locked</th><td className="ds-small">{mm.lock.length ? mm.lock.join(' · ') : '—'}<div className="ds-muted" style={{ marginTop: '0.25rem' }}>Set by the wrapper and not accepted as props, so every instance looks the same.</div></td></tr>
      </tbody></table></div>}
      {model.api.filter(n => API[n]).map(n => <div key={n} style={{ marginBottom: '1.5rem' }}>
        <h3 className="dk-h3"><code className="ds-mono">{n}</code></h3>
        <div className="ds-boxed"><table className="ds-table"><thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>{API[n].props.filter(p => p.name !== 'forceState').map(p => <tr key={p.name}><td><code>{p.name}</code>{!p.optional && <span style={{ color: 'var(--lds-color-icon-danger)' }}> *</span>}</td><td><code style={{ color: 'var(--lds-color-text-selected)', wordBreak: 'break-word' }}>{p.type.length > 120 ? p.type.slice(0, 120) + '…' : p.type}</code></td><td><code>{p.default ?? ''}</code></td><td className="ds-muted">{p.doc}</td></tr>)}</tbody></table></div>
      </div>)}

      {frozen && <><H2 id="specs" sub="The contract. The conformance test renders each case at 1920×1080 and compares computed styles; any mismatch fails the build.">Specs</H2>
        <div className="ds-boxed"><table className="ds-table"><thead><tr><th>Case</th><th>State</th><th>Property</th><th>Value</th></tr></thead>
          <tbody>{frozen.checks.flatMap((c, i) => { const rows = c.geometry ? Object.entries(c.geometry.expect).map(([k, v]) => [`${k} of ${c.geometry!.of} in ${c.geometry!.in}`, remText(v)]) : Object.entries(c.expect || {}).map(([k, v]) => [k, remText(v.replace(/^~/, 'contains '))]);
            return rows.map(([k, v], j) => <tr key={`${i}-${j}`}>{j === 0 && <><td rowSpan={rows.length} className="ds-mono ds-small">{c.spec}{c.target ? ` ${c.target}` : ''}</td><td rowSpan={rows.length}>{c.state}</td></>}<td className="ds-mono ds-small">{k}</td><td className="ds-mono ds-small">{v}</td></tr>); })}</tbody></table></div></>}
    </div>
  );
}
