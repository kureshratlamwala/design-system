import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import { CodeBlock, remText } from '../shared';
import { Control, DocModel, Matrix, Measure, Opt, Props, STATE_CODE, STATE_DESC, STATE_LABEL, STATE_PROPS, cellProps, toJsx } from './model';

/* ------------------------------------------------------------------ State matrix */
/** Rows = one prop (with descriptions), columns = states or another prop. Every cell is the real component in that state. */
export function StateMatrix({ model, m }: { model: DocModel; m: Matrix }) {
  const cols: Array<Opt | string> = m.cols.kind === 'state' ? m.cols.states : m.cols.options;
  const colLabel = (c: Opt | string) => (typeof c === 'string' ? STATE_LABEL[c] : c.label);
  const cellId = (r: Opt, c: Opt | string) => `${model.id}--${m.id}--${r.value}--${typeof c === 'string' ? c : c.value}`;
  const cell = (r: Opt, c: Opt | string) => <td key={cellId(r, c)}><div className="dk-cell" data-cell={cellId(r, c)}>{model.render(cellProps(model, m, r, c))}</div></td>;
  const optHead = (r: Opt, code?: string) => <><div className="dk-rowname">{r.label}</div>{r.description && <div className="dk-rowdesc">{r.description}</div>}{code !== '' && <code className="dk-rowcode">{code}</code>}</>;
  const colHead = (c: Opt | string) => typeof c === 'string'
    ? <><div className="dk-rowname">{STATE_LABEL[c]}</div><div className="dk-rowdesc">{m.stateNotes?.[c] ?? STATE_DESC[c]}</div>{STATE_CODE[c] && <code className="dk-rowcode">{STATE_CODE[c]}</code>}</>
    : optHead(c, `${(m.cols as { prop: string }).prop}="${String(c.value)}"`);
  return (
    <section className="dk-block" id={`m-${m.id}`}>
      <h3 className="dk-h3">{m.title}</h3>
      {m.description && <p className="ds-p">{m.description}</p>}
      <div className="dk-scroll">
        {m.transpose ? (
          <table className="dk-matrix">
            <thead><tr><th className="dk-matrix__corner">{m.cols.kind === 'state' ? 'State' : m.cols.label} <span aria-hidden>↓</span> · {m.rows.label} <span aria-hidden>→</span></th>
              {m.rows.options.map(r => <th key={String(r.value)} scope="col"><div>{r.label}</div>{r.description && <div className="dk-rowdesc" style={{ fontWeight: 400 }}>{r.description}</div>}</th>)}</tr></thead>
            <tbody>{cols.map(c => <tr key={colLabel(c)}><th scope="row">{colHead(c)}</th>{m.rows.options.map(r => cell(r, c))}</tr>)}</tbody>
          </table>
        ) : (
          <table className="dk-matrix">
            <thead><tr><th className="dk-matrix__corner">{m.rows.label} <span aria-hidden>↓</span> · {m.cols.kind === 'state' ? 'State' : m.cols.label} <span aria-hidden>→</span></th>
              {cols.map(c => <th key={colLabel(c)} scope="col">{colLabel(c)}</th>)}</tr></thead>
            <tbody>{m.rows.options.map(r => <tr key={String(r.value)}><th scope="row">{optHead(r, r.code ?? `${m.rows.prop}="${String(r.value)}"`)}</th>{cols.map(c => cell(r, c))}</tr>)}</tbody>
          </table>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Size table */
function Measured({ children, measure }: { children: React.ReactNode; measure: Measure[] }) {
  const ref = useRef<HTMLDivElement>(null); const [vals, setVals] = useState<string[]>([]);
  useLayoutEffect(() => {
    const host = ref.current; if (!host) return;
    const read = () => setVals(measure.map(m => { const el = (m.target ? host.querySelector(m.target) : host.firstElementChild) as HTMLElement | null; if (!el) return '—';
      if (m.prop === 'height' || m.prop === 'width') return remText(Math.round(el.getBoundingClientRect()[m.prop])); return remText(getComputedStyle(el).getPropertyValue(m.prop)); }));
    read(); const t = setTimeout(read, 300); return () => clearTimeout(t);
  }, []);
  return <><td><div ref={ref} className="dk-cell">{children}</div></td>{measure.map((m, i) => <td key={m.label} className="ds-mono ds-small">{vals[i] ?? ''}</td>)}</>;
}
export function SizeTable({ model }: { model: DocModel }) {
  const s = model.sizes!; return (
    <section className="dk-block">
      <div className="dk-scroll"><table className="dk-table"><thead><tr><th>Size</th><th>Sample</th>{s.measure.map(m => <th key={m.label}>{m.label}</th>)}</tr></thead>
        <tbody>{s.options.map(o => <tr key={String(o.value)}><th scope="row"><div className="dk-rowname">{o.label}</div>{o.description && <div className="dk-rowdesc">{o.description}</div>}<code className="dk-rowcode">{o.code ?? `${s.prop}="${String(o.value)}"`}</code></th>
          <Measured measure={s.measure}>{model.render({ ...model.defaults, ...s.fixed, [s.prop]: o.value, ...(o.props || {}) })}</Measured></tr>)}</tbody></table></div>
      <p className="ds-small" style={{ marginTop: '0.5rem' }}>Values are measured from the rendered component in this page.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ Configurations */
export function ConfigTable({ model }: { model: DocModel }) {
  const c = model.configurations!; return (
    <section className="dk-block">
      {c.description && <p className="ds-p">{c.description}</p>}
      <div className="dk-scroll"><table className="dk-table"><thead><tr><th>Configuration</th>{model.wide ? <th colSpan={2}>Example and code</th> : <><th>Example</th><th>Code</th></>}</tr></thead>
        <tbody>{c.items.map(it => { const p = { ...model.defaults, ...it.props }; return <tr key={it.label}><th scope="row"><div className="dk-rowname">{it.label}</div><div className="dk-rowdesc">{it.description}</div></th>
          {model.wide
            ? <td colSpan={2}><div className="dk-cell dk-cell--wide">{it.render ? it.render() : model.render(p)}</div><code className="dk-code dk-code--below">{it.code ?? toJsx(model, p)}</code></td>
            : <><td><div className="dk-cell">{it.render ? it.render() : model.render(p)}</div></td><td><code className="dk-code">{it.code ?? toJsx(model, p)}</code></td></>}</tr>; })}</tbody></table></div>
    </section>
  );
}

/* ------------------------------------------------------------------ Playground */

/** Searchable picker over the full icon set (docs-only stand-in until Select ships). */
function IconPicker({ id, value, onChange }: { id: string; value?: string; onChange: (v?: string) => void }) {
  const [q, setQ] = useState(''); const [open, setOpen] = useState(false);
  const hits = useMemo(() => UI.iconNames.filter(n => n.includes(q.trim().toLowerCase())).slice(0, 48), [q]);
  return (
    <div className="dk-iconpick">
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button id={id} type="button" className={'lds-fieldbox' + (open ? ' is-open' : '')} data-lds-size="sm" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          {value && <UI.Icon name={value as UI.IconName} size={16} />}
          <span className={'lds-fieldbox__value' + (value ? '' : ' is-placeholder')}>{value || 'None'}</span>
          <span className="lds-fieldbox__icon lds-fieldbox__chev" aria-hidden><UI.Icon name="chevron-down" size={20} /></span>
        </button>
        {value && <UI.IconButton icon="x" label="Remove icon" size="sm" hierarchy="secondary-gray" onClick={() => onChange(undefined)} />}
      </div>
      {open && <div className="dk-iconpick__pop">
        <UI.SearchField aria-label="Search icons" autoFocus placeholder={`Search ${UI.iconNames.length} icons`} value={q} onChange={v => setQ(v)} />
        <div className="dk-iconpick__grid">{hits.map(n => <button key={n} type="button" title={n} aria-label={n} className={'dk-iconpick__cell' + (n === value ? ' is-on' : '')} onClick={() => { onChange(n); setOpen(false); }}><UI.Icon name={n} size={20} /></button>)}</div>
        {hits.length === 0 && <p className="ds-small">No icons match.</p>}
      </div>}
    </div>
  );
}

export function Playground({ model }: { model: DocModel }) {
  const init: Props = { ...model.defaults };
  const [p, setP] = useState<Props>(init); const [state, setState] = useState('default');
  const set = (k: string, v: unknown) => setP(o => ({ ...o, [k]: v }));
  const live = { ...p, ...STATE_PROPS[state] };
  const code = `import { ${model.component} } from '@lumberfi/ui';\n\n${toJsx(model, { ...p, ...(state === 'disabled' || state === 'loading' ? STATE_PROPS[state] : {}) })}`;
  const ctl = (c: Control) => {
    const id = `pg-${model.id}-${'prop' in c ? c.prop : 'state'}`;
    const own = c.kind === 'select' || c.kind === 'state' || c.kind === 'text' || c.kind === 'number';
    return <div key={id} className="dk-ctl">{!own && <label htmlFor={id} className="dk-ctl__label">{c.label}</label>}{(() => {
      switch (c.kind) {
        case 'select': return <UI.Select id={id} label={c.label} size="sm" searchable={c.options.length > 5} value={String(p[c.prop] ?? '')}
          options={c.options.map(o => ({ value: String(o.value), label: o.label }))} onChange={v => { const o = c.options.find(x => String(x.value) === v); set(c.prop, o ? o.value : undefined); }} />;
        case 'state': return <UI.Select id={id} label={c.label} size="sm" searchable={false} value={state} options={c.states.map(s => ({ value: s, label: STATE_LABEL[s] }))} onChange={v => setState(v)} />;
        case 'toggle': return <span><UI.Toggle aria-label={c.label} checked={!!p[c.prop]} onChange={v => set(c.prop, v)} /></span>;
        case 'text': return <UI.TextField id={id} label={c.label} size="sm" value={String(p[c.prop] ?? '')} onChange={v => set(c.prop, v)} />;
        case 'number': return <UI.TextField id={id} label={c.label} size="sm" type="number" format="number" min={c.min} max={c.max} value={String(p[c.prop] ?? 0)} onChange={v => set(c.prop, Number(v))} />;
        case 'icon': return <IconPicker id={id} value={p[c.prop] as string | undefined} onChange={v => set(c.prop, v)} />;
      }
    })()}</div>;
  };
  return (
    <section className="dk-block" aria-label="Playground">
      <div className="dk-play">
        <div className="dk-play__controls">{model.playground.map(ctl)}<UI.Button hierarchy="link-gray" size="sm" onClick={() => { setP(init); setState('default'); }}>Reset</UI.Button></div>
        <div className="dk-play__stage">
          <div className={'dk-play__preview' + (model.wide ? ' dk-play__preview--wide' : '')}>{model.render(live)}</div>
          <p className="ds-small" style={{ margin: 0 }}>{state === 'default' ? 'Hover, press and tab to the preview: real interactions work here.' : `Showing ${STATE_LABEL[state].toLowerCase()}. Interactions still work.`}</p>
        </div>
      </div>
      <CodeBlock label="tsx" code={code} maxHeight={13.75} />
    </section>
  );
}
