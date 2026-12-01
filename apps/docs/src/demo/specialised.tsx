/** Shared demo data and helpers for the specialised docs (moved from models/specialised.tsx). */
import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
export const P = (p: Props): any => p;
export const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
export const ONE = { kind: 'state' as const, states: ['default'] };

/* ---------------------------------------------------------------- Period navigator (molecule) */
export const PERIODS = ['Sep 12 – Sep 18, 2026', 'Sep 19 – Sep 25, 2026', 'Sep 26 – Oct 2, 2026'];
export function PeriodDemo(p: Props) { const { edge, ...r } = p as { edge?: string }; const [i, set] = useState(edge === 'first' ? 0 : edge === 'middle' ? 1 : 2);
  return <UI.PeriodNavigator {...P(r)} label={PERIODS[i]} onPrev={() => set(Math.max(0, i - 1))} onNext={() => set(Math.min(PERIODS.length - 1, i + 1))} prevDisabled={i === 0} nextDisabled={edge !== 'middle' && i === PERIODS.length - 1} prevLabel="Previous week" nextLabel="Next week" />; }

/* ---------------------------------------------------------------- Segmented progress bar (molecule) */
export const HOURS: UI.ProgressSegment[] = [{ label: 'Regular', value: 16420 }, { label: 'Overtime', value: 2310.5 }, { label: 'Double time', value: 412 }, { label: 'Time off', value: 1248.1 }];

/* ---------------------------------------------------------------- Timeline */
export const TL = (current: boolean): UI.TimelineItem[] => [
  { id: '3', title: '10 employees added', description: 'LumberAdmin', time: 'Today, 1:52 PM PT', tone: 'success', current, status: <UI.Badge color="success" size="sm">Completed</UI.Badge>, children: <UI.Link href="#">View employees</UI.Link> },
  { id: '2', title: '2 employees failed', description: 'Missing pay rate', time: 'Today, 11:08 AM PT', tone: 'danger', status: <UI.Badge color="danger" size="sm">Failed</UI.Badge> },
  { id: '1', title: 'Draft created', description: 'Weekly field crew · Sep 26 – Oct 2', time: 'Yesterday, 4:40 PM PT', tone: 'neutral' },
];

/* ---------------------------------------------------------------- Month calendar */
export const EVENTS = (busy: boolean): UI.CalendarEvent[] => [
  { date: '2026-11-11', label: 'Veterans Day', tone: 'neutral' }, { date: '2026-11-26', end: '2026-11-27', label: 'Thanksgiving', tone: 'neutral' },
  { date: '2026-11-06', label: 'Pay date', tone: 'success' }, { date: '2026-11-20', label: 'Pay date', tone: 'success' },
  { date: '2026-11-16', end: '2026-11-18', label: 'O. Rhye · Vacation', tone: 'brand' }, { date: '2026-11-17', label: 'P. Baker · Sick', tone: 'warning' },
  ...(busy ? [{ date: '2026-11-17', label: 'L. Steiner · Vacation', tone: 'brand' as const }, { date: '2026-11-17', label: 'D. Wilkinson · Personal', tone: 'discovery' as const }, { date: '2026-11-17', label: 'C. Wu · Jury duty', tone: 'neutral' as const }] : []),
];
export function CalDemo(p: Props) { const { busy, ...r } = p as { busy?: boolean }; const [m, set] = useState('2026-11');
  return <div style={{ width: '100%', minWidth: '44rem' }}><UI.MonthCalendar {...P(r)} month={m} onMonthChange={set} today="2026-11-17" events={EVENTS(!!busy)} onEventClick={() => {}} /></div>; }

/* ---------------------------------------------------------------- Wizard */
export const STEPS: UI.WizardStep[] = ['Details', 'Calculation', 'Pay rules', 'Notifications', 'Assign', 'Review'].map((l, i) => ({ id: String(i), label: l }));
export function WizardDemo(p: Props) { const { start, ...r } = p as { start?: number; layout?: string }; const [c, set] = useState(Number(start ?? 0));
  return <div style={{ width: '100%', minWidth: '52rem', border: r.layout === 'panel' ? '1px solid var(--lds-color-border)' : undefined, borderRadius: 'var(--lds-radius-large)', overflow: 'hidden' }}>
    <UI.Wizard {...P(r)} steps={STEPS} current={c} onStepChange={set} onCancel={() => set(0)} onFinish={() => set(0)} finishLabel="Save recurring earning">
      <UI.FormSection title={STEPS[c].label} layout="stacked"><UI.TextField label="Earning name" defaultValue="Tool allowance" /></UI.FormSection>
    </UI.Wizard></div>; }

/* ---------------------------------------------------------------- Notification center */
export const SECTIONS = (kind: string): UI.NotificationSection[] => {
  const notes: UI.NotificationSection = { id: 'n', title: 'Notifications', count: 3, children: <>
    <UI.NotificationItem icon="file-06" tone="warning" title="Issues pending review" time="2:19 PM" description="Unresolved issues have not been reviewed in the last 7 days." unread />
    <UI.NotificationItem icon="download-cloud-02" tone="brand" title="Timecard overview report" time="11:19 AM" description="The report is ready to export." action={<UI.Button size="xs">Export</UI.Button>} />
    <UI.NotificationItem icon="calendar" title="New task assignment" time="11/19 4:19 PM" description="Assigned by Fernando Contreras. Site: 1000 Innovation Way." /></> };
  if (kind === 'running') return [{ id: 't', title: 'In progress', count: 1, note: 'Work continues while you navigate and survives a refresh.', children: <UI.TaskItem title="Exporting ‘Documents.zip’" stage="Packaging 182 files · 1:24" progress={42} note="Cannot be cancelled" /> }, notes];
  if (kind === 'failed') return [{ id: 'a', title: 'Needs attention', count: 1, children: <UI.TaskItem status="failed" title="Export failed: ‘Documents.zip’" stage="Stopped at 61% · 2:03" actions={<><UI.Button size="xs">Retry</UI.Button><UI.Button size="xs" hierarchy="secondary-gray">Open employee documents</UI.Button></>} /> }, notes];
  return [notes];
};
export function NcDemo(p: Props) { const { scenario, foot } = p as { scenario?: string; foot?: boolean }; const [o, set] = useState(true);
  return <div style={{ minHeight: '10rem' }}>{o ? <UI.NotificationCenter inline open onClose={() => set(false)} sections={SECTIONS(String(scenario))} footer={foot ? <UI.Link href="#">See all activity</UI.Link> : undefined} /> : <UI.Button onClick={() => set(true)}>Open again</UI.Button>}</div>; }

/* ---------------------------------------------------------------- Employee picker */
export const PEOPLE = Array.from({ length: 24 }, (_, i) => ({ id: `EMP-${1040 + i}`, name: `${['Olivia', 'Phoenix', 'Lana', 'Demi', 'Candice', 'Natali', 'Drew', 'Orlando'][i % 8]} ${['Rhye', 'Baker', 'Steiner', 'Wilkinson', 'Wu', 'Craig'][i % 6]}`,
  meta: `${['Carpenter', 'Laborer', 'Operator', 'Electrician'][i % 4]} · EMP-${1040 + i}`, group: ['Weekly field crew', 'Biweekly office'][i % 2], union: ['Carpenters Local 22', 'Laborers Local 300', '—'][i % 3] }));
export function PickerDemo(p: Props) { const { pre } = p as { pre?: boolean }; const [o, set] = useState(true); const [chips, setChips] = useState<string[]>([]);
  return <div style={{ width: '100%', minWidth: '66rem' }}>
    {!o && <UI.Button onClick={() => set(true)}>Open again</UI.Button>}
    <UI.EmployeePicker inline open={o} onClose={() => set(false)} onConfirm={() => set(false)} employees={PEOPLE} defaultSelected={pre ? ['EMP-1041', 'EMP-1043', 'EMP-1046'] : []}
      columns={[{ field: 'group', header: 'Pay group', width: 12 }, { field: 'union', header: 'Union', width: 12, flex: 1 }]}
      filters={<><UI.FilterChip label="Pay group" value={chips.includes('g') ? 'Weekly field crew' : undefined} onClick={() => setChips(['g', ...chips])} onClear={() => setChips(chips.filter(x => x !== 'g'))} /><UI.FilterChip label="Union" onClick={() => {}} /></>} /></div>; }

/* ---------------------------------------------------------------- Check preview */
export const CHECK = { companyName: 'ChiefStar Construction LLC', companyAddress: ['1820 Industrial Way', 'Sacramento, CA 95815'], bankName: 'Pacific Western Bank', payee: 'Marisol Ortega', payeeAddress: ['411 Alder St', 'Davis, CA 95616'],
  amount: 1893.86, date: 'Oct 16, 2026', checkNumber: '1042', account: '4402917735', memo: 'Pay period Oct 5 – Oct 11', signature: 'L. Castellanos' };
export function CheckDemo(p: Props) { const [z, setZ] = useState(Number(p.scale ?? 0.75)); const { bad, ...r } = p as { bad?: boolean };
  return <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}><UI.ZoomControl value={z} onChange={setZ} />
    <div style={{ maxWidth: '100%', overflow: 'auto' }}><UI.CheckPreview {...CHECK} {...P(r)} routing={bad ? '121000359' : '121000358'} scale={z} /></div></div>; }

/* ---------------------------------------------------------------- Overlay (molecule) */
export function OverlayDemo(p: Props) { const [o, setO] = useState(true); const { content } = p as { content?: string };
  return <div style={{ position: 'relative', width: '100%', minWidth: '30rem', height: '12rem', borderRadius: 'var(--lds-radius-large)', border: '1px solid var(--lds-color-border)', background: 'var(--lds-elevation-surface)', padding: '1.25rem', color: 'var(--lds-color-text-subtlest)' }}>
    {o ? 'Page content under the overlay…' : <UI.Button onClick={() => setO(true)}>Show overlay</UI.Button>}
    <UI.Overlay contained open={o} onClick={() => setO(false)}>{content === 'loader' ? <UI.Spinner size={32} label="Calculating payroll" /> : null}</UI.Overlay></div>; }

