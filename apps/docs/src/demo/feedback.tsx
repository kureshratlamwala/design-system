/** Shared demo data and helpers for the feedback docs (moved from models/feedback.tsx). */
import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
export const P = (p: Props): any => p;
export const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
export const APPEAR: Opt[] = [
  { value: 'information', label: 'Information', description: 'Neutral news: a new rule, a scheduled change.' }, { value: 'success', label: 'Success', description: 'Something finished well.' },
  { value: 'warning', label: 'Warning', description: 'Needs attention, does not block.' }, { value: 'error', label: 'Error', description: 'Blocks progress; says how to fix it.' },
  { value: 'discovery', label: 'Discovery', description: 'Something new or unusual to explore.' }, { value: 'neutral', label: 'Neutral', description: 'Context with no urgency.' },
];
/** Sample width in rem; 0 fills the cell (with a 28rem floor). */
export const W = (n: React.ReactNode, w = 36) => <div style={w ? { width: `${w}rem`, maxWidth: '100%' } : { width: '100%', minWidth: '28rem' }}>{n}</div>;




export function ToastDemo() { const t = UI.useToast(); return <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
  <UI.Button size="sm" hierarchy="secondary-gray" onClick={() => t.show({ title: 'Pay group assigned', description: '12 employees moved to Weekly field crew.', actions: [{ label: 'Undo', onClick: () => {} }] })}>Success</UI.Button>
  <UI.Button size="sm" hierarchy="secondary-gray" onClick={() => t.show({ appearance: 'error', title: 'Could not push to payroll', description: 'Try again in a minute.' })}>Error</UI.Button>
  <UI.Button size="sm" hierarchy="secondary-gray" onClick={() => { t.show({ id: 'up', appearance: 'loading', title: 'Pushing 24 timesheets…' }); setTimeout(() => t.show({ id: 'up', title: '24 timesheets pushed' }), 1500); }}>Loading → success</UI.Button>
</div>; }



export const ITEMS: UI.DetailItem[] = [{ label: 'Pay group', value: 'Weekly field crew' }, { label: 'Pay rate', value: '$42.50 / hr' }, { label: 'Union', value: 'Carpenters Local 22' }, { label: 'Start date', value: 'Oct 1, 2026' }, { label: 'End date', value: '' }];


export function PagerDemo() { const [i, setI] = useState(3); return <UI.RecordPager index={i} total={12} noun="employee" onPrevious={() => setI(i - 1)} onNext={() => setI(i + 1)} />; }


export function StatusDemo(p: Props) { const [v, setV] = useState('enabled'); return <UI.StatusMenuButton label="Employee status" value={v} onChange={setV} {...P(p)} options={[{ value: 'enabled', label: 'Enabled', tone: 'success' }, { value: 'disabled', label: 'Disabled', tone: 'neutral' }, { value: 'terminated', label: 'Terminated', tone: 'danger' }]} />; }

