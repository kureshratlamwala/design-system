/**
 * Spec fixtures, generated from the doc models (route #fixtures, not in the nav).
 * Every matrix cell renders as data-spec="<model>--<matrix>--<row>--<col>", every size as "<model>--size--<value>".
 * window.__LDS_EQUIV lists forced-state / real-state pairs so tests can prove they share one style rule.
 */
import React from 'react';
import MuiButton from '@mui/material/Button';
import { MODELS } from './models';
import { cellProps, Opt } from './doc-kit/model';

const F = ({ id, children }: { id: string; children: React.ReactNode }) => <div data-spec={id} style={{ display: 'inline-flex', alignItems: 'flex-start', alignSelf: 'flex-start', padding: '0.5rem' }}>{children}</div>;

export function Fixtures() {
  const out: React.ReactNode[] = []; const equiv: Array<{ forced: string; real: string; state: string }> = [];
  for (const model of MODELS) for (const m of model.matrices) {
    const cols: Array<Opt | string> = m.cols.kind === 'state' ? m.cols.states : m.cols.options;
    for (const r of m.rows.options) for (const c of cols) {
      const id = `${model.id}--${m.id}--${r.value}--${typeof c === 'string' ? c : c.value}`;
      out.push(<F key={id} id={id}>{model.render(cellProps(model, m, r, c))}</F>);
      if (typeof c === 'string' && (c === 'hover' || c === 'focus') && m.cols.kind === 'state' && m.cols.states.includes('default'))
        equiv.push({ forced: id, real: `${model.id}--${m.id}--${r.value}--default`, state: c });
    }
  }
  for (const model of MODELS) if (model.sizes) for (const o of model.sizes.options) {
    const id = `${model.id}--size--${o.value}`;
    out.push(<F key={id} id={id}>{model.render({ ...model.defaults, ...model.sizes.fixed, [model.sizes.prop]: o.value, ...(o.props || {}) })}</F>);
  }
  (window as unknown as { __LDS_EQUIV: typeof equiv }).__LDS_EQUIV = equiv;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '0.5rem', padding: '1.5rem' }}>
      {out}
      <F id="raw-contained"><MuiButton variant="contained">Raw MUI</MuiButton></F>
      <F id="raw-outlined-secondary"><MuiButton variant="outlined" color="secondary">Raw MUI</MuiButton></F>
    </div>
  );
}
