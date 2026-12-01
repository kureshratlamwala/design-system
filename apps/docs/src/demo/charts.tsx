/** Shared demo data and helpers for the charts docs (moved from models/charts.tsx). */
import React from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
export const P = (p: Props): any => p;
export const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
export const ONE = { kind: 'state' as const, states: ['default'] };
export const PERIODS = ['Aug 1', 'Aug 15', 'Aug 29', 'Sep 12', 'Sep 26', 'Oct 10', 'Oct 24', 'Nov 7'];
export const GROUPS = ['Weekly field crew', 'Biweekly office', 'Monthly salaried', 'Seasonal crew'];
export const W = (w: string, el: React.ReactNode) => <div style={{ width: '100%', minWidth: w }}>{el}</div>;

/* ---------------------------------------------------------------- Bar chart */
export const barData = (set: string): { categories: string[]; series: UI.ChartSeries[] } => set === 'stacked'
  ? { categories: GROUPS, series: [{ label: 'Regular', data: [16420, 8210, 6400, 2310], stack: 'h' }, { label: 'Overtime', data: [2310, 410, 0, 380], stack: 'h' }, { label: 'Double time', data: [412, 0, 0, 96], stack: 'h' }] }
  : set === 'grouped' ? { categories: GROUPS, series: [{ label: 'Last period', data: [182400, 96200, 88100, 21400] }, { label: 'This period', data: [194250, 97900, 88100, 26800] }] }
  : { categories: GROUPS, series: [{ label: 'Gross pay', data: [194250, 97900, 88100, 26800] }] };

/* ---------------------------------------------------------------- Line chart */

/* ---------------------------------------------------------------- Donut chart */

/* ---------------------------------------------------------------- Sparkline (molecule) */

/* ---------------------------------------------------------------- Gauge (molecule) */

