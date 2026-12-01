/** Shared demo data and helpers for the shell docs (moved from models/shell.tsx). */
import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
export const P = (p: Props): any => p;
export const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
export const Full = ({ children, w }: { children: React.ReactNode; w?: string }) => <div style={{ width: w ?? '100%', minWidth: w ? undefined : '40rem' }}>{children}</div>;

export const NAV: UI.TopNavItem[] = [{ id: 'home', label: 'Home' }, { id: 'people', label: 'People' }, { id: 'time', label: 'Time', children: [{ id: 'timesheets', label: 'Timesheets' }, { id: 'timeoff', label: 'Time off' }] },
  { id: 'pay', label: 'Pay', children: [{ id: 'runs', label: 'Payroll runs' }, { id: 'history', label: 'Pay history' }] }, { id: 'reports', label: 'Reports' }];
export const ACTIONS: UI.TopNavAction[] = [{ id: 'bell', icon: 'bell', label: 'Notifications', count: 3 }, { id: 'settings', icon: 'settings', label: 'Settings' }];
export function TopNavDemo(p: Props) { const [a, setA] = useState('runs'); return <Full w={p.narrow ? '30rem' : '64rem'}><UI.TopNavigation logo={<UI.Logo />} items={NAV} actions={ACTIONS} activeId={a} onNavigate={setA} {...P(p)} /></Full>; }

export const SECTIONS: UI.SideNavSection[] = [
  { title: 'Company', items: [{ id: 'profile', label: 'Company profile' }, { id: 'locations', label: 'Locations' }, { id: 'banks', label: 'Bank accounts' }] },
  { title: 'Time off', items: [{ id: 'vacation', label: 'Vacation pay' }, { id: 'holidays', label: 'Holiday calendar' }, { id: 'requests', label: 'Time off requests' }] },
];
export const REPORTS: UI.SideNavSection[] = [
  { title: 'Timesheet reports', collapsible: true, items: [{ id: 'hours', label: 'Hours by employee' }, { id: 'certified', label: 'Certified payroll' }] },
  { title: 'Payroll reports', collapsible: true, items: [{ id: 'gl', label: 'General ledger' }, { id: 'register', label: 'Payroll register' }, { id: 'tax', label: 'Tax liability' }] },
];



export const GROUPS: UI.FilterOption[] = [{ value: 'weekly', label: 'Weekly field crew' }, { value: 'biweekly', label: 'Biweekly office' }, { value: 'monthly', label: 'Monthly salaried' }];
export const DEPTS: UI.FilterOption[] = ['Carpentry', 'Concrete', 'Electrical', 'Plumbing', 'Site management'].map(d => ({ value: d.toLowerCase(), label: d }));
export const UNIONS: UI.FilterOption[] = [{ value: 'c22', label: 'Carpenters Local 22' }, { value: 'l300', label: 'Laborers Local 300' }, { value: 'ibew6', label: 'IBEW Local 6' }, { value: 'none', label: 'Non-union' }];
export function FilterDemo(p: Props) { const { more, ...rest } = p as { more?: boolean }; p = rest; const [q, setQ] = useState(''); const [pg, setPg] = useState<string[]>(['weekly']); const [dp, setDp] = useState<string[]>([]); const [un, setUn] = useState<string[]>([]);
  const n = [pg, dp, un].filter(x => x.length).length;
  return <Full><UI.FilterBar search={{ value: q, onChange: setQ, placeholder: 'Search employees' }} appliedCount={n} onResetAll={() => { setPg([]); setDp([]); setUn([]); }} {...P(p)} onMoreFilters={more ? () => {} : undefined}
    actions={<UI.Button hierarchy="secondary-gray" size="sm" leadingIcon="download">Export</UI.Button>}>
    <UI.FilterChip label="Pay group" options={GROUPS} selected={pg} onChange={setPg} />
    <UI.FilterChip label="Department" options={DEPTS} multiple selected={dp} onChange={setDp} />
    <UI.FilterChip label="Union" options={UNIONS} multiple selected={un} onChange={setUn} /></UI.FilterBar></Full>; }

export function ToolbarDemo(p: Props) { const [n, setN] = useState(Number(p.sel ?? 0)); return <Full><div style={{ border: '1px solid var(--lds-color-border-bold)', borderRadius: 'var(--lds-radius-large)', overflow: 'hidden' }}>
  <UI.TableToolbar title="Employees" selectedCount={n} onClearSelection={() => setN(0)} noun="employees" start={<UI.SearchField aria-label="Search employees" placeholder="Search employees" />}
    end={<><UI.SegmentedControl label="Show" items={[{ value: 'all', label: 'All' }, { value: 'flag', label: 'Flagged', count: 3 }]} /><UI.IconButton icon="download" label="Export" hierarchy="secondary-gray" size="sm" /></>}
    bulkActions={<><UI.Button hierarchy="secondary-gray" size="sm">Assign pay group</UI.Button><UI.Button size="sm">Approve</UI.Button></>} />
  <div style={{ padding: '1.5rem', color: 'var(--lds-color-text-subtlest)' }}>Table rows…</div></div></Full>; }

