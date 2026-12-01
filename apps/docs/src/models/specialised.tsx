import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
const ONE = { kind: 'state' as const, states: ['default'] };

/* ---------------------------------------------------------------- Period navigator (molecule) */
const PERIODS = ['Sep 12 – Sep 18, 2026', 'Sep 19 – Sep 25, 2026', 'Sep 26 – Oct 2, 2026'];
function PeriodDemo(p: Props) { const { edge, ...r } = p as { edge?: string }; const [i, set] = useState(edge === 'first' ? 0 : edge === 'middle' ? 1 : 2);
  return <UI.PeriodNavigator {...P(r)} label={PERIODS[i]} onPrev={() => set(Math.max(0, i - 1))} onNext={() => set(Math.min(PERIODS.length - 1, i + 1))} prevDisabled={i === 0} nextDisabled={edge !== 'middle' && i === PERIODS.length - 1} prevLabel="Previous week" nextLabel="Next week" />; }
const periodNavigator: DocModel = {
  id: 'period-navigator', name: 'Period navigator', level: 'molecule', component: 'PeriodNavigator', exports: ['PeriodNavigator'], api: ['PeriodNavigatorProps'],
  description: 'Steps through pay periods, weeks or months: a bordered pill with the period between two arrows. Used on timesheets, push to payroll and run pages.',
  mui: 'IconButton × 2 (custom group)', defaults: { size: 'md', edge: 'last' },
  render: p => <PeriodDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ edge, ...r }) => ({ label: 'Sep 26 – Oct 2, 2026', onPrev: '{prev}', onNext: '{next}', nextDisabled: edge === 'last' ? true : undefined, prevDisabled: edge === 'first' ? true : undefined, ...r }),
  matrices: [{ id: 'size', title: 'Size × position', rows: { prop: 'size', label: 'Size', options: [{ value: 'md', label: 'md · 2.5rem', description: 'Page headers.' }, { value: 'sm', label: 'sm · 2.25rem', description: 'Toolbars, filter bars.' }] },
    cols: { kind: 'prop', prop: 'edge', label: 'Period', options: [{ value: 'first', label: 'Earliest', description: 'Previous disabled.' }, { value: 'middle', label: 'Middle' }, { value: 'last', label: 'Current', description: 'Next disabled: no future periods.' }] } }],
  playground: [sel('size', 'Size', [{ value: 'md', label: 'md' }, { value: 'sm', label: 'sm' }]), sel('edge', 'Period', [{ value: 'first', label: 'Earliest' }, { value: 'middle', label: 'Middle' }, { value: 'last', label: 'Current' }])],
  usage: { anatomy: [['Previous', 'Tertiary icon button, named for the unit ("Previous week")'], ['Label', '0.875rem/500, tabular figures'], ['Next', 'Disabled at the current period']],
    when: ['Pages scoped to one pay period or week'], whenNot: ['Picking any date: use DatePicker'], dos: ['Name the arrows with the unit'], donts: ["Don't let people step into periods that don't exist yet"],
    accessibility: ['A labelled group; the label is a polite live region so the new period is announced'] },
};

/* ---------------------------------------------------------------- Segmented progress bar (molecule) */
const HOURS: UI.ProgressSegment[] = [{ label: 'Regular', value: 16420 }, { label: 'Overtime', value: 2310.5 }, { label: 'Double time', value: 412 }, { label: 'Time off', value: 1248.1 }];
const segmented: DocModel = {
  id: 'segmented-progress', name: 'Segmented progress bar', level: 'molecule', component: 'SegmentedProgressBar', exports: ['SegmentedProgressBar'], api: ['SegmentedProgressBarProps', 'ProgressSegment'],
  description: 'One stacked bar split by category with a legend of percent and value. The hours breakdown on payroll runs: regular, overtime, double time, time off.',
  mui: 'Custom', defaults: { label: 'Hours breakdown', legend: true, set: 'hours' },
  render: p => { const { set, ...r } = p as { set?: string }; return <div style={{ width: '28rem' }}><UI.SegmentedProgressBar {...P(r)} segments={set === 'two' ? [{ label: 'Approved', value: 38, color: 'teal' }, { label: 'Pending', value: 4, color: 'orange' }] : HOURS} format={v => `${v.toLocaleString('en-US')} h`} /></div>; },
  toProps: ({ set, ...r }) => ({ ...r, segments: '{segments}' }),
  matrices: [{ id: 'data', title: 'Data × legend', rows: { prop: 'set', label: 'Data', options: [{ value: 'hours', label: 'Hours breakdown', description: 'Default colour order: blue, orange, purple, teal.' }, { value: 'two', label: 'Two categories', description: 'Colours set per segment.' }] },
    cols: { kind: 'prop', prop: 'legend', label: 'Legend', options: [{ value: true, label: 'With legend' }, { value: false, label: 'Bar only' }] } }],
  playground: [sel('set', 'Data', [{ value: 'hours', label: 'Hours breakdown' }, { value: 'two', label: 'Two categories' }]), { kind: 'toggle', prop: 'legend', label: 'Legend' }, { kind: 'text', prop: 'label', label: 'Label' }],
  usage: { anatomy: [['Track', '0.5rem, #eef2f6, 0.125rem gaps'], ['Segments', 'Chart colours: blue, orange #f79009, purple, teal #15b79e, pink, grey'], ['Legend', 'Dot, label, percent, value']],
    when: ['Showing how a total splits into a few categories'], whenNot: ['Progress toward a goal: use ProgressBar', 'More than six categories: use a table'], dos: ['Keep the same colour for the same category everywhere'], donts: ["Don't rely on colour alone: keep the legend"],
    accessibility: ['The bar is an image whose name lists every category with percent and value'] },
};

/* ---------------------------------------------------------------- Timeline */
const TL = (current: boolean): UI.TimelineItem[] => [
  { id: '3', title: '10 employees added', description: 'LumberAdmin', time: 'Today, 1:52 PM PT', tone: 'success', current, status: <UI.Badge color="success" size="sm">Completed</UI.Badge>, children: <UI.Link href="#">View employees</UI.Link> },
  { id: '2', title: '2 employees failed', description: 'Missing pay rate', time: 'Today, 11:08 AM PT', tone: 'danger', status: <UI.Badge color="danger" size="sm">Failed</UI.Badge> },
  { id: '1', title: 'Draft created', description: 'Weekly field crew · Sep 26 – Oct 2', time: 'Yesterday, 4:40 PM PT', tone: 'neutral' },
];
const timeline: DocModel = {
  id: 'timeline', name: 'Timeline', level: 'organism', component: 'Timeline', exports: ['Timeline', 'TimelineItem'], api: ['TimelineProps', 'TimelineItem'],
  description: 'An ordered history, newest first: push history, audit trails, payout history. A rail with tone dots, or compact rows in a box.',
  mui: 'Custom (ol)', defaults: { variant: 'rail', current: true },
  render: p => { const { current, ...r } = p as { current?: boolean }; return <div style={{ width: '26rem' }}><UI.Timeline {...P(r)} items={TL(!!current)} /></div>; },
  toProps: ({ current, ...r }) => ({ ...r, items: '{history}' }),
  matrices: [{ id: 'variant', title: 'Variant × latest entry', rows: { prop: 'variant', label: 'Variant', options: [{ value: 'rail', label: 'Rail', description: 'Status, title, description, time, extra content.' }, { value: 'list', label: 'List', description: 'Title and time in bordered rows.' }] },
    cols: { kind: 'prop', prop: 'current', label: 'Latest', options: [{ value: false, label: 'All equal' }, { value: true, label: 'Current entry', description: 'Larger dot with a tone ring.' }] } }],
  playground: [sel('variant', 'Variant', [{ value: 'rail', label: 'Rail' }, { value: 'list', label: 'List' }]), { kind: 'toggle', prop: 'current', label: 'Current entry' }],
  usage: { anatomy: [['Rail', '0.125rem #e3e8ef line'], ['Dot', '0.625rem in the tone with a white halo; current 0.75rem with a ring'], ['Entry', 'Status badge, title 0.875rem/600, description, time 0.75rem']],
    when: ['A record of what happened and when'], whenNot: ['Steps still to do: use Stepper'], dos: ['Newest first', 'Pair tone with a status word'], donts: ["Don't use tone dots without text"],
    accessibility: ['An ordered list; the current entry says "(current)" to screen readers'] },
};

/* ---------------------------------------------------------------- Month calendar */
const EVENTS = (busy: boolean): UI.CalendarEvent[] => [
  { date: '2026-11-11', label: 'Veterans Day', tone: 'neutral' }, { date: '2026-11-26', end: '2026-11-27', label: 'Thanksgiving', tone: 'neutral' },
  { date: '2026-11-06', label: 'Pay date', tone: 'success' }, { date: '2026-11-20', label: 'Pay date', tone: 'success' },
  { date: '2026-11-16', end: '2026-11-18', label: 'O. Rhye · Vacation', tone: 'brand' }, { date: '2026-11-17', label: 'P. Baker · Sick', tone: 'warning' },
  ...(busy ? [{ date: '2026-11-17', label: 'L. Steiner · Vacation', tone: 'brand' as const }, { date: '2026-11-17', label: 'D. Wilkinson · Personal', tone: 'discovery' as const }, { date: '2026-11-17', label: 'C. Wu · Jury duty', tone: 'neutral' as const }] : []),
];
function CalDemo(p: Props) { const { busy, ...r } = p as { busy?: boolean }; const [m, set] = useState('2026-11');
  return <div style={{ width: '100%', minWidth: '44rem' }}><UI.MonthCalendar {...P(r)} month={m} onMonthChange={set} today="2026-11-17" events={EVENTS(!!busy)} onEventClick={() => {}} /></div>; }
const calendar: DocModel = {
  id: 'calendar', wide: true, name: 'Calendar (month)', level: 'organism', component: 'MonthCalendar', exports: ['MonthCalendar', 'CalendarEvent'], api: ['MonthCalendarProps', 'CalendarEvent'],
  description: 'A month grid with event bars: time-off requests, holidays, pay dates. Multi-day events repeat on each day; busy days collapse into "+N more".',
  mui: 'Custom (table)', defaults: { weekStartsOn: 0, busy: false, maxEvents: 3 },
  render: p => <CalDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ busy, ...r }) => ({ month: '2026-11', onMonthChange: '{setMonth}', events: '{events}', ...r, weekStartsOn: r.weekStartsOn ? 1 : undefined, maxEvents: undefined }),
  matrices: [{ id: 'load', title: 'Load', rows: { prop: 'busy', label: 'Load', options: [{ value: false, label: 'Typical', description: 'Holidays, pay dates, multi-day requests.' }, { value: true, label: 'Busy day', description: 'Over three events: "+N more".' }] }, cols: ONE }],
  configurations: { title: 'Week start', items: [{ label: 'Monday first', description: 'For crews that schedule Monday to Sunday. Sunday is the US payroll default.', props: { weekStartsOn: 1 } }] },
  playground: [sel('weekStartsOn', 'Week starts', [{ value: 0, label: 'Sunday' }, { value: 1, label: 'Monday' }]), { kind: 'toggle', prop: 'busy', label: 'Busy day' }, { kind: 'number', prop: 'maxEvents', label: 'Bars per day', min: 1, max: 5 }],
  usage: { anatomy: [['Header', 'Previous, month title, next, Today, actions'], ['Weekday row', '#f8fafc, 0.75rem/600'], ['Day cell', '6.75rem tall; today is a blue circle'], ['Event bar', '0.6875rem/600 on the tone fill with a 0.1875rem left bar']],
    when: ['Seeing time off, holidays and pay dates across a month'], whenNot: ['Picking a date: use DatePicker'], dos: ['Use tone for the event type and keep a legend nearby'], donts: ["Don't put more than three bars in a day"],
    accessibility: ['A table with a caption and weekday headers; each day has its full date as its name; clickable events are buttons'] },
};

/* ---------------------------------------------------------------- Wizard */
const STEPS: UI.WizardStep[] = ['Details', 'Calculation', 'Pay rules', 'Notifications', 'Assign', 'Review'].map((l, i) => ({ id: String(i), label: l }));
function WizardDemo(p: Props) { const { start, ...r } = p as { start?: number; layout?: string }; const [c, set] = useState(Number(start ?? 0));
  return <div style={{ width: '100%', minWidth: '52rem', border: r.layout === 'panel' ? '1px solid var(--lds-color-border)' : undefined, borderRadius: 'var(--lds-radius-large)', overflow: 'hidden' }}>
    <UI.Wizard {...P(r)} steps={STEPS} current={c} onStepChange={set} onCancel={() => set(0)} onFinish={() => set(0)} finishLabel="Save recurring earning">
      <UI.FormSection title={STEPS[c].label} layout="stacked"><UI.TextField label="Earning name" defaultValue="Tool allowance" /></UI.FormSection>
    </UI.Wizard></div>; }
const wizard: DocModel = {
  id: 'wizard', wide: true, name: 'Wizard', level: 'organism', component: 'Wizard', exports: ['Wizard', 'StepDots', 'WizardStep'], api: ['WizardProps', 'WizardStep', 'StepDotsProps'],
  description: 'A multi-step task: stepper on top, the step\'s content, then a footer with "Prev: step", progress dots and "Next: step". Full page or inside a panel.',
  mui: 'Stepper + Buttons', defaults: { layout: 'page', start: 1 },
  render: p => <WizardDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ start, ...r }) => ({ steps: '{steps}', current: '{step}', onStepChange: '{setStep}', onCancel: '{close}', onFinish: '{save}', ...r }),
  matrices: [{ id: 'step', title: 'Step', fixed: { layout: 'page' }, rows: { prop: 'start', label: 'Step', options: [{ value: 0, label: 'First', description: 'Cancel on the left.' }, { value: 2, label: 'Middle', description: 'Done steps are clickable; "Prev: step".' }, { value: 5, label: 'Last', description: 'The finish label replaces Next.' }] }, cols: ONE }],
  configurations: { title: 'Layouts', items: [{ label: 'Panel', description: 'Inside a SidePanel or Modal: padded step bar, scrolling body, padded footer.', props: { layout: 'panel', start: 2 } }] },
  playground: [sel('layout', 'Layout', [{ value: 'page', label: 'Page' }, { value: 'panel', label: 'Panel' }]), sel('start', 'Step', STEPS.map((s, i) => ({ value: i, label: s.label }))), { kind: 'toggle', prop: 'nextDisabled', label: 'Next disabled' }],
  usage: { anatomy: [['Stepper', 'Full width; done steps clickable'], ['Body', 'The step\'s fields'], ['Footer', 'Cancel or "Prev: step" · dots · "Next: step" or the finish label']],
    when: ['Setup that needs several dependent decisions'], whenNot: ['One form: use a Modal or a page with FormSections'], dos: ['Name the next step on the button', 'Validate before Next'], donts: ["Don't skip ahead past invalid steps"],
    accessibility: ['The section is named by the current step; dots announce "Step n of m"'] },
};

/* ---------------------------------------------------------------- Notification center */
const SECTIONS = (kind: string): UI.NotificationSection[] => {
  const notes: UI.NotificationSection = { id: 'n', title: 'Notifications', count: 3, children: <>
    <UI.NotificationItem icon="file-06" tone="warning" title="Issues pending review" time="2:19 PM" description="Unresolved issues have not been reviewed in the last 7 days." unread />
    <UI.NotificationItem icon="download-cloud-02" tone="brand" title="Timecard overview report" time="11:19 AM" description="The report is ready to export." action={<UI.Button size="xs">Export</UI.Button>} />
    <UI.NotificationItem icon="calendar" title="New task assignment" time="11/19 4:19 PM" description="Assigned by Fernando Contreras. Site: 1000 Innovation Way." /></> };
  if (kind === 'running') return [{ id: 't', title: 'In progress', count: 1, note: 'Work continues while you navigate and survives a refresh.', children: <UI.TaskItem title="Exporting ‘Documents.zip’" stage="Packaging 182 files · 1:24" progress={42} note="Cannot be cancelled" /> }, notes];
  if (kind === 'failed') return [{ id: 'a', title: 'Needs attention', count: 1, children: <UI.TaskItem status="failed" title="Export failed: ‘Documents.zip’" stage="Stopped at 61% · 2:03" actions={<><UI.Button size="xs">Retry</UI.Button><UI.Button size="xs" hierarchy="secondary-gray">Open employee documents</UI.Button></>} /> }, notes];
  return [notes];
};
function NcDemo(p: Props) { const { scenario, foot } = p as { scenario?: string; foot?: boolean }; const [o, set] = useState(true);
  return <div style={{ minHeight: '10rem' }}>{o ? <UI.NotificationCenter inline open onClose={() => set(false)} sections={SECTIONS(String(scenario))} footer={foot ? <UI.Link href="#">See all activity</UI.Link> : undefined} /> : <UI.Button onClick={() => set(true)}>Open again</UI.Button>}</div>; }
const notificationCenter: DocModel = {
  id: 'notification-center', name: 'Notification center', level: 'organism', component: 'NotificationCenter', exports: ['NotificationCenter', 'NotificationItem', 'TaskItem', 'NotificationSection'],
  api: ['NotificationCenterProps', 'NotificationSection', 'NotificationItemProps', 'TaskItemProps'],
  description: 'The bell\'s inbox: collapsible sections for running background tasks, failures that need attention and notifications. Opens as a 25rem popover under the bell.',
  mui: 'Popover', defaults: { scenario: 'running', foot: true },
  render: p => <NcDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ scenario, foot }) => ({ open: '{open}', anchorEl: '{bell}', onClose: '{close}', sections: '{sections}', footer: foot ? '{<Link>See all activity</Link>}' : undefined }),
  matrices: [{ id: 'scenario', title: 'Content', rows: { prop: 'scenario', label: 'Content', options: [{ value: 'running', label: 'Task running', description: 'In progress section with a TaskItem.' }, { value: 'failed', label: 'Task failed', description: 'Needs attention, with Retry.' }, { value: 'notes', label: 'Notifications only' }] }, cols: ONE }],
  playground: [sel('scenario', 'Content', [{ value: 'running', label: 'Task running' }, { value: 'failed', label: 'Task failed' }, { value: 'notes', label: 'Notifications only' }]), { kind: 'toggle', prop: 'foot', label: 'Footer link' }],
  usage: { anatomy: [['Header', 'Title and close'], ['Section', 'Uppercase toggle with count, optional note'], ['NotificationItem', 'Icon tile, title, time, description, one action; unread tinted'], ['TaskItem', 'Stage, progress bar, caveat, actions'], ['Footer', 'Link to all activity']],
    when: ['Background tasks and system notifications'], whenNot: ['Confirming an action just taken: use Toast'], dos: ['Keep one action per item', 'Put failures in their own section at the top'], donts: ["Don't remove a running task until it ends"],
    accessibility: ['A labelled dialog; section toggles are buttons with aria-expanded; unread items say "Unread"'] },
};

/* ---------------------------------------------------------------- Employee picker */
const PEOPLE = Array.from({ length: 24 }, (_, i) => ({ id: `EMP-${1040 + i}`, name: `${['Olivia', 'Phoenix', 'Lana', 'Demi', 'Candice', 'Natali', 'Drew', 'Orlando'][i % 8]} ${['Rhye', 'Baker', 'Steiner', 'Wilkinson', 'Wu', 'Craig'][i % 6]}`,
  meta: `${['Carpenter', 'Laborer', 'Operator', 'Electrician'][i % 4]} · EMP-${1040 + i}`, group: ['Weekly field crew', 'Biweekly office'][i % 2], union: ['Carpenters Local 22', 'Laborers Local 300', '—'][i % 3] }));
function PickerDemo(p: Props) { const { pre } = p as { pre?: boolean }; const [o, set] = useState(true); const [chips, setChips] = useState<string[]>([]);
  return <div style={{ width: '100%', minWidth: '66rem' }}>
    {!o && <UI.Button onClick={() => set(true)}>Open again</UI.Button>}
    <UI.EmployeePicker inline open={o} onClose={() => set(false)} onConfirm={() => set(false)} employees={PEOPLE} defaultSelected={pre ? ['EMP-1041', 'EMP-1043', 'EMP-1046'] : []}
      columns={[{ field: 'group', header: 'Pay group', width: 12 }, { field: 'union', header: 'Union', width: 12, flex: 1 }]}
      filters={<><UI.FilterChip label="Pay group" value={chips.includes('g') ? 'Weekly field crew' : undefined} onClick={() => setChips(['g', ...chips])} onClear={() => setChips(chips.filter(x => x !== 'g'))} /><UI.FilterChip label="Union" onClick={() => {}} /></>} /></div>; }
const employeePicker: DocModel = {
  id: 'employee-picker', name: 'Employee picker', level: 'organism', component: 'EmployeePicker', exports: ['EmployeePicker', 'PickerEmployee'], api: ['EmployeePickerProps', 'PickerEmployee'],
  description: 'Choose employees from a searchable, filterable table in a 60rem modal. All / Selected tabs keep the running count; selections survive search and filters.',
  mui: 'Dialog + DataGridPremium', defaults: { pre: false },
  render: p => <PickerDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ pre }) => ({ open: '{open}', onClose: '{close}', onConfirm: '{assign}', employees: '{employees}', columns: '{columns}', defaultSelected: pre ? '{assigned}' : undefined, filters: '{<FilterChip … />}' }),
  matrices: [{ id: 'start', title: 'Starting selection', rows: { prop: 'pre', label: 'Start', options: [{ value: false, label: 'Empty', description: 'Confirm is disabled until someone is chosen.' }, { value: true, label: 'Pre-selected', description: 'Editing an existing assignment.' }] }, cols: ONE }],
  playground: [{ kind: 'toggle', prop: 'pre', label: 'Pre-selected' }],
  usage: { anatomy: [['Tabs', 'All / Selected with counts'], ['Search', '20rem'], ['Filters', 'FilterChips'], ['Table', 'DataTable with checkbox selection, 25rem tall, compact rows'], ['Footer', 'Cancel · "Add n employees"']],
    when: ['Assigning people to a pay group, union, earning or run'], whenNot: ['Choosing one person in a form: use Select with avatars'], dos: ['Say the count on the confirm button'], donts: ["Don't clear selections when the search changes"],
    accessibility: ['A labelled dialog; the table is a grid with labelled checkboxes; the search has a name'] },
  conflicts: [{ item: 'Radius', figma: '—', product: '1rem (ES picker) · Modal uses 0.75rem', kept: 'Modal radius, for one modal style' }],
};

/* ---------------------------------------------------------------- Check preview */
const CHECK = { companyName: 'ChiefStar Construction LLC', companyAddress: ['1820 Industrial Way', 'Sacramento, CA 95815'], bankName: 'Pacific Western Bank', payee: 'Marisol Ortega', payeeAddress: ['411 Alder St', 'Davis, CA 95616'],
  amount: 1893.86, date: 'Oct 16, 2026', checkNumber: '1042', account: '4402917735', memo: 'Pay period Oct 5 – Oct 11', signature: 'L. Castellanos' };
function CheckDemo(p: Props) { const [z, setZ] = useState(Number(p.scale ?? 0.75)); const { bad, ...r } = p as { bad?: boolean };
  return <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}><UI.ZoomControl value={z} onChange={setZ} />
    <div style={{ maxWidth: '100%', overflow: 'auto' }}><UI.CheckPreview {...CHECK} {...P(r)} routing={bad ? '121000359' : '121000358'} scale={z} /></div></div>; }
const checkPreview: DocModel = {
  id: 'check-preview', name: 'Check preview', level: 'organism', component: 'CheckPreview', exports: ['CheckPreview', 'ZoomControl', 'micrCells', 'isValidRouting', 'DLT159'], api: ['CheckPreviewProps'],
  description: 'The check face on DLT 159 stock (check on top) with the MICR line placed by character position. Everything Lumber prints is shown in check-ink red.',
  mui: 'Custom', defaults: { showGuides: false, scale: 0.75, bad: false },
  render: p => <CheckDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ bad, ...r }) => ({ companyName: '…', payee: '…', amount: 1893.86, routing: bad ? '121000359' : '121000358', account: '…', checkNumber: '1042', ...r }),
  matrices: [{ id: 'guides', title: 'Guides', rows: { prop: 'showGuides', label: 'Guides', options: [{ value: false, label: 'Print view' }, { value: true, label: 'MICR clear band', description: 'Bottom 5/8in reserved for MICR characters.' }] }, cols: ONE }],
  configurations: { title: 'Validation', items: [{ label: 'Invalid routing number', description: 'Fails the ABA 3-7-1 checksum: the MICR line is not drawn and an error shows.', props: { bad: true } }] },
  playground: [{ kind: 'toggle', prop: 'showGuides', label: 'Guides' }, { kind: 'toggle', prop: 'bad', label: 'Invalid routing' }],
  usage: { anatomy: [['Company and bank', 'Top left and centre'], ['Number and date', 'Top right'], ['Amount in words', 'With security stars'], ['Payee', 'Pay to the order of'], ['Signature', 'Script over a rule'], ['MICR line', 'Aux on-us 45–52, transit 33–43, account from 31']],
    when: ['Check stationery setup and print preview'], dos: ['Validate the routing number with the ABA checksum', 'Keep the bottom 5/8in clear except MICR'], donts: ["Don't print MICR without a MICR font"],
    accessibility: ['An image named with check number, payee and amount'] },
};

/* ---------------------------------------------------------------- Overlay (molecule) */
function OverlayDemo(p: Props) { const [o, setO] = useState(true); const { content } = p as { content?: string };
  return <div style={{ position: 'relative', width: '100%', minWidth: '30rem', height: '12rem', borderRadius: 'var(--lds-radius-large)', border: '1px solid var(--lds-color-border)', background: 'var(--lds-elevation-surface)', padding: '1.25rem', color: 'var(--lds-color-text-subtlest)' }}>
    {o ? 'Page content under the overlay…' : <UI.Button onClick={() => setO(true)}>Show overlay</UI.Button>}
    <UI.Overlay contained open={o} onClick={() => setO(false)}>{content === 'loader' ? <UI.Spinner size={32} label="Calculating payroll" /> : null}</UI.Overlay></div>; }
const overlay: DocModel = {
  id: 'overlay', name: 'Overlay', level: 'molecule', component: 'Overlay', exports: ['Overlay'], api: ['OverlayProps'],
  description: 'The blanket scrim (#111927 at 30%) behind modals and side panels. Both draw it for you and can turn it off (overlay={false}); use Overlay directly for blocking loaders.',
  mui: 'Backdrop', defaults: { content: 'none' },
  render: p => <OverlayDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ content }) => ({ open: '{busy}', onClick: content === 'loader' ? undefined : '{close}', children: content === 'loader' ? '{<Spinner label="Calculating payroll" />}' : undefined }),
  matrices: [{ id: 'content', title: 'Content', description: 'Click the scrim to dismiss it, as a modal does.', rows: { prop: 'content', label: 'Content', options: [{ value: 'none', label: 'Scrim only', description: 'What Modal and SidePanel draw behind themselves.' }, { value: 'loader', label: 'Blocking loader', description: 'A spinner over the page while it recalculates.' }] }, cols: ONE }],
  configurations: { title: 'Scope', items: [{ label: 'Contained', description: 'contained: covers its positioned parent (a card or section) instead of the page.', props: { content: 'loader' } }] },
  playground: [sel('content', 'Content', [{ value: 'none', label: 'Scrim only' }, { value: 'loader', label: 'Blocking loader' }])],
  usage: { anatomy: [['Scrim', 'color.blanket, layer.blanket'], ['Content', 'Optional, centred']], when: ['Blocking the page while something must finish', 'Behind custom overlays'], whenNot: ['Modals and side panels: they draw their own (overlay prop)'],
    dos: ['Say what is happening in the loader label'], donts: ["Don't stack overlays"], accessibility: ['The scrim alone is hidden from assistive tech; a loader inside is announced by its label'] },
};

export const SPECIAL_MODELS: DocModel[] = [overlay, periodNavigator, segmented, timeline, calendar, wizard, notificationCenter, employeePicker, checkPreview];
