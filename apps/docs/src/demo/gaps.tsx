/** Shared demo data and helpers for the gaps docs (moved from models/gaps.tsx). */
import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
export const P = (p: Props): any => p;
export const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
export const ONE = { kind: 'state' as const, states: ['default'] };
export const W = (w: string, el: React.ReactNode) => <div style={{ width: w }}>{el}</div>;

/* ---------------------------------------------------------------- Number field */

/* ---------------------------------------------------------------- Chip toggle group */
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => ({ value: d.toLowerCase(), label: d }));

/* ---------------------------------------------------------------- Slider */

/* ---------------------------------------------------------------- List */
export const FILES: UI.ListRow[] = [
  { id: 'f1', icon: 'file-06', primary: 'Payroll register — Oct 16.xlsx', secondary: 'Uploaded by LumberAdmin · 2.4 MB', meta: 'Today' },
  { id: 'f2', icon: 'file-06', primary: 'Certified payroll WH-347.pdf', secondary: 'Generated · 840 KB', meta: 'Yesterday' },
  { id: 'f3', icon: 'file-06', primary: 'Union remittance — Local 22.csv', secondary: 'Generated · 120 KB', meta: 'Oct 12' },
];
export const PEOPLE: UI.ListRow[] = ['Olivia Rhye', 'Phoenix Baker', 'Lana Steiner', 'Demi Wilkinson'].map((n, i) => ({ id: `p${i}`, avatar: { name: n }, primary: n, secondary: ['Carpenter', 'Laborer', 'Operator', 'Electrician'][i] + ` · EMP-${1040 + i}`, meta: ['$1,216.00', '$1,837.88', '$2,139.00', '$1,928.50'][i] }));

/* ---------------------------------------------------------------- Simple table */
export interface EarnRow { type: string; hours: number; rate: number; amount: number; [k: string]: unknown }
export const EARN: EarnRow[] = [{ type: 'Regular', hours: 40, rate: 26, amount: 1040 }, { type: 'Overtime', hours: 2.44, rate: 39, amount: 95.16 }, { type: 'Holiday', hours: 8, rate: 26, amount: 208 }];

/* ---------------------------------------------------------------- Popover */

/* ---------------------------------------------------------------- Tree view */
export const TREE: UI.TreeNode[] = [
  { id: 'j1', label: 'Harbourfront Tower B', children: [{ id: 'j1a', label: '16-120 Power' }, { id: 'j1b', label: '03-300 Concrete' }, { id: 'j1c', label: '06-100 Framing' }] },
  { id: 'j2', label: 'Riverside Clinic', children: [{ id: 'j2a', label: '06-100 Framing' }, { id: 'j2b', label: '09-900 Painting', disabled: true }] },
  { id: 'j3', label: 'Northgate Parking', children: [{ id: 'j3a', label: '31-000 Earthwork' }] },
];
export function TreeDemo(p: Props) { const [s, set] = useState<string[]>(p.checkboxes ? ['j1a', 'j1b'] : ['j1a']); return W('22rem', <UI.TreeView {...P(p)} label="Jobs and cost codes" items={TREE} selected={s} onSelect={set} defaultExpanded={['j1', 'j2']} />); }

/* ---------------------------------------------------------------- Date-time pickers */

