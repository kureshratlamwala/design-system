/** Shared demo data and helpers for the navigation docs (moved from models/navigation.tsx). */
import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
export const P = (p: Props): any => p;
export const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
export const toneOpts: Opt[] = ['success', 'warning', 'danger', 'information', 'neutral', 'discovery'].map(t => ({ value: t, label: t[0].toUpperCase() + t.slice(1) }));
export const MENU_ITEMS: UI.DropdownItem[] = [
  { id: 'edit', label: 'Edit', icon: 'edit' }, { id: 'dup', label: 'Duplicate', icon: 'copy', shortcut: '⌘D' },
  { id: 'export', label: 'Export CSV', icon: 'download', description: 'Current filters apply' },
  { id: 'del', label: 'Delete', icon: 'trash', destructive: true, divider: true },
];

/* ---------------------------------------------------------------- Filter chip */
export const PG_OPTS: UI.FilterOption[] = [{ value: 'weekly', label: 'Weekly field crew' }, { value: 'biweekly', label: 'Biweekly office' }, { value: 'monthly', label: 'Monthly salaried' }, { value: 'seasonal', label: 'Seasonal crew' }];
/** The chip opens its own menu: nothing applies until a choice is made. "count" pre-selects that many values (multiple choice). */
export function FilterChipDemo({ applied, count, multiple, ...p }: Props & { applied?: boolean; count?: number; multiple?: boolean }) {
  const n = applied ? Math.max(1, Number(count ?? 1)) : 0; const multi = multiple ?? n > 1;
  const [sel, setSel] = useState<string[]>(PG_OPTS.slice(0, n).map(o => o.value));
  return <UI.FilterChip label="Pay group" {...P(p)} options={PG_OPTS} multiple={multi} selected={sel} onChange={setSel} />;
}

/* ---------------------------------------------------------------- Tag */
export function ToggleTag(p: Props) { const [s, setS] = useState(!!p.selected); return <UI.Tag text="Overtime" {...P(p)} selected={s} onToggle={setS} />; }

/* ---------------------------------------------------------------- Dropdown menu */

/* ---------------------------------------------------------------- Split button */

/* ---------------------------------------------------------------- Tabs */
export const TAB_ITEMS: UI.TabItem[] = [{ id: 'all', label: 'All', count: 24 }, { id: 'pending', label: 'Pending', count: 3 }, { id: 'approved', label: 'Approved' }, { id: 'archived', label: 'Archived', disabled: true }];

/* ---------------------------------------------------------------- Segmented control */
export const SEGS: UI.SegmentItem[] = [{ value: 'all', label: 'All', count: 24 }, { value: 'blockers', label: 'Blockers', count: 2 }, { value: 'warnings', label: 'Warnings' }];

/* ---------------------------------------------------------------- Breadcrumbs */
export const CRUMBS: UI.Crumb[] = [{ label: 'Settings', icon: 'home', iconOnly: true }, { label: 'Union' }, { label: 'CAKCA Work' }, { label: 'New benefit' }];

/* ---------------------------------------------------------------- Pagination */
export function PagerDemo(p: Props) { const [pg, setPg] = useState(Number(p.page) || 3); const [ps, setPs] = useState(25);
  return <div style={{ width: p.narrow ? '22rem' : '48rem', border: '1px solid var(--lds-color-border)', borderRadius: 'var(--lds-radius-large)', background: 'var(--lds-elevation-surface)' }}>
    <UI.Pagination page={pg} pageSize={ps} total={312} noun="employees" onPageChange={setPg} onPageSizeChange={setPs} variant={(p.variant as 'full') || 'full'} /></div>; }

/* ---------------------------------------------------------------- Stepper */
export const STEPS: UI.StepItem[] = [{ id: 'd', label: 'Details', description: 'Name and pay group' }, { id: 'r', label: 'Rates', description: 'Earnings and deductions' }, { id: 'v', label: 'Review', description: 'Check and save' }];
export function StepperDemo(p: Props) { const [c, setC] = useState(Number(p.current ?? 1)); return <div style={{ width: p.orientation === 'vertical' ? '18rem' : '32rem' }}><UI.Stepper steps={p.desc ? STEPS : STEPS.map(({ description: _d, ...s }) => s)} current={c} onStepClick={p.clickable ? setC : undefined} {...P({ orientation: p.orientation, stretch: p.stretch })} /></div>; }

