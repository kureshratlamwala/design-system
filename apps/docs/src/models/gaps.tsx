import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
const ONE = { kind: 'state' as const, states: ['default'] };
const W = (w: string, el: React.ReactNode) => <div style={{ width: w }}>{el}</div>;

/* ---------------------------------------------------------------- Number field */
const numberField: DocModel = {
  id: 'number-field', name: 'Number field', level: 'molecule', component: 'NumberField', exports: ['NumberField'], api: ['NumberFieldProps'],
  description: 'Typed numbers with min, max and step: rates, hours, amounts, tiers. Arrow keys step (Shift: ×10); − and + buttons; formats as currency, hours or percent on blur.',
  mui: 'Base UI NumberField (MUI v9 recipe) in the Lumber field', defaults: { label: 'Hourly rate', format: 'currency', defaultValue: 42.5, min: 0, step: 0.25 },
  render: p => W('18rem', <UI.NumberField {...P(p)} />),
  matrices: [{ id: 'format', title: 'Format', rows: { prop: 'format', label: 'Format', options: [
    { value: 'currency', label: 'Currency', description: '$42.50', props: { label: 'Hourly rate', defaultValue: 42.5, step: 0.25 } },
    { value: 'hours', label: 'Hours', description: '8.5 hr', props: { label: 'Daily overtime after', defaultValue: 8, step: 0.5, max: 24 } },
    { value: 'percent', label: 'Percent', description: '4%', props: { label: 'Accrual rate', defaultValue: 4, step: 0.5, max: 100 } },
    { value: 'number', label: 'Number', description: 'Plain count.', props: { label: 'Max carryover days', defaultValue: 5, step: 1 } }] }, cols: ONE }],
  configurations: { title: 'Configurations', items: [
    { label: 'Error', description: 'Out of range: the message says the limits.', props: { format: 'hours', label: 'Weekly hours', defaultValue: 90, max: 80, error: 'Enter 0 to 80 hours' } },
    { label: 'No steppers', description: 'Keys still step; for wide ranges where buttons add little.', props: { hideSteppers: true } },
    { label: 'Disabled', description: 'Set by a policy elsewhere.', props: { disabled: true } }] },
  playground: [sel('format', 'Format', [{ value: 'currency', label: 'Currency' }, { value: 'hours', label: 'Hours' }, { value: 'percent', label: 'Percent' }, { value: 'number', label: 'Number' }]), { kind: 'number', prop: 'step', label: 'Step', min: 0 }, { kind: 'toggle', prop: 'hideSteppers', label: 'Hide steppers' }, { kind: 'toggle', prop: 'disabled', label: 'Disabled' }],
  usage: { anatomy: [['Field', 'Same box as TextField; right-aligned tabular figures'], ['Steppers', '− and +, quiet'], ['Formatting', 'Intl, en-US']], when: ['Any number people type: rates, hours, limits'], whenNot: ['Picking on a scale: use Slider'], dos: ['Set min, max and step to the business rule'], donts: ["Don't use TextField for numbers"],
    accessibility: ['A spinbutton with its value text; − and + are labelled buttons'] },
};

/* ---------------------------------------------------------------- Chip toggle group */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => ({ value: d.toLowerCase(), label: d }));
const chipToggle: DocModel = {
  id: 'chip-toggle', name: 'Chip toggle group', level: 'molecule', component: 'ChipToggleGroup', exports: ['ChipToggleGroup'], api: ['ChipToggleGroupProps'],
  description: 'Chips that stay on: work days, or one of two choices ("Vacation days" / "Cash out"). From the holiday calendar settings.',
  mui: 'ToggleButtonGroup', defaults: { label: 'Work days', multiple: true },
  render: p => { const multi = p.multiple !== false; return <UI.ChipToggleGroup {...P(p)} options={multi ? DAYS : [{ value: 'days', label: 'Vacation days' }, { value: 'cash', label: 'Cash out' }]} defaultValue={multi ? ['mon', 'tue', 'wed', 'thu', 'fri'] : ['days']} />; },
  toProps: r => ({ ...r, options: '{days}', value: '{selected}', onChange: '{setSelected}' }),
  matrices: [{ id: 'mode', title: 'Mode', rows: { prop: 'multiple', label: 'Mode', options: [{ value: true, label: 'Multiple', description: 'Any number on.' }, { value: false, label: 'Single', description: 'Exactly one on.', props: { label: 'Payout' } }] }, cols: ONE }],
  playground: [{ kind: 'toggle', prop: 'multiple', label: 'Multiple' }, { kind: 'toggle', prop: 'disabled', label: 'Disabled' }],
  usage: { anatomy: [['Chip', '2.5rem, slate border'], ['On', 'Brand border and tint']], when: ['Short options shown all at once'], whenNot: ['More than eight options: use Select'], dos: ['Keep labels to a word or two'], donts: ["Don't use for actions"], accessibility: ['A labelled group of toggle buttons with aria-pressed'] },
};

/* ---------------------------------------------------------------- Slider */
const slider: DocModel = {
  id: 'slider', name: 'Slider', level: 'molecule', component: 'Slider', exports: ['Slider'], api: ['SliderProps'],
  description: 'Pick a value or a range on a scale: accrual rates, thresholds, tier ranges. Pair with NumberField when exact entry matters.',
  mui: 'Slider', defaults: { label: 'Overtime after', range: false },
  render: p => { const { range, ...r } = p as { range?: boolean }; return W('24rem', range
    ? <UI.Slider {...P(r)} label="Tier range" defaultValue={[40, 60]} min={0} max={80} format={v => `${v} hr`} marks={[{ value: 0, label: '0' }, { value: 40, label: '40' }, { value: 80, label: '80' }]} />
    : <UI.Slider {...P(r)} defaultValue={40} min={0} max={60} step={0.5} format={v => `${v} hr`} />); },
  toProps: ({ range, ...r }) => ({ ...r, defaultValue: range ? '{[40, 60]}' : '{40}', format: '{v => `${v} hr`}' }),
  matrices: [{ id: 'kind', title: 'Kind', rows: { prop: 'range', label: 'Kind', options: [{ value: false, label: 'Single', description: 'One value.' }, { value: true, label: 'Range', description: 'From and to, with marks.' }] }, cols: ONE }],
  playground: [{ kind: 'toggle', prop: 'range', label: 'Range' }, { kind: 'toggle', prop: 'disabled', label: 'Disabled' }],
  usage: { anatomy: [['Label and value', 'Value right-aligned'], ['Track', 'Brand fill on a grey rail'], ['Thumb', '1.25rem, value bubble on drag']], when: ['Approximate values on a known scale'], whenNot: ['Exact entry: use NumberField'], dos: ['Show units in format'], donts: ["Don't use for money"], accessibility: ['Each thumb is a slider with value text; arrow keys step'] },
};

/* ---------------------------------------------------------------- List */
const FILES: UI.ListRow[] = [
  { id: 'f1', icon: 'file-06', primary: 'Payroll register — Oct 16.xlsx', secondary: 'Uploaded by LumberAdmin · 2.4 MB', meta: 'Today' },
  { id: 'f2', icon: 'file-06', primary: 'Certified payroll WH-347.pdf', secondary: 'Generated · 840 KB', meta: 'Yesterday' },
  { id: 'f3', icon: 'file-06', primary: 'Union remittance — Local 22.csv', secondary: 'Generated · 120 KB', meta: 'Oct 12' },
];
const PEOPLE: UI.ListRow[] = ['Olivia Rhye', 'Phoenix Baker', 'Lana Steiner', 'Demi Wilkinson'].map((n, i) => ({ id: `p${i}`, avatar: { name: n }, primary: n, secondary: ['Carpenter', 'Laborer', 'Operator', 'Electrician'][i] + ` · EMP-${1040 + i}`, meta: ['$1,216.00', '$1,837.88', '$2,139.00', '$1,928.50'][i] }));
const list: DocModel = {
  id: 'list', name: 'List', level: 'molecule', component: 'List', exports: ['List', 'ListRow'], api: ['ListProps', 'ListRow'],
  description: 'Rows of people, files or actions: avatar or icon, two lines, meta and actions. Selectable as a listbox. Replaces one-off file rows, worker lists and action lists.',
  mui: 'List + ListItemButton', defaults: { set: 'people', label: 'Workers' },
  render: p => { const { set, ...r } = p as { set?: string }; return W('34rem', <UI.List {...P(r)} items={set === 'files' ? FILES.map(f => ({ ...f, actions: <UI.IconButton icon="download-01" label={`Download ${f.primary}`} size="sm" /> })) : PEOPLE} />); },
  toProps: ({ set, ...r }) => ({ ...r, items: set === 'files' ? '{files}' : '{workers}' }),
  matrices: [{ id: 'content', title: 'Content × selection', rows: { prop: 'set', label: 'Content', options: [{ value: 'people', label: 'People', description: 'Avatar, name, trade, amount.' }, { value: 'files', label: 'Files', description: 'Icon, name, size, date, action.', props: { label: 'Files' } }] },
    cols: { kind: 'prop', prop: 'selectable', label: 'Selection', options: [{ value: '', label: 'None' }, { value: 'multiple', label: 'Multiple', description: 'Checkboxes, tinted rows.', props: { defaultSelected: ['p1'] } }] } }],
  configurations: { title: 'Configurations', items: [{ label: 'Plain, small', description: 'No box; 2.5rem rows inside cards and popovers.', props: { appearance: 'plain', size: 'sm' } }] },
  playground: [sel('set', 'Content', [{ value: 'people', label: 'People' }, { value: 'files', label: 'Files' }]), sel('selectable', 'Selection', [{ value: '', label: 'None' }, { value: 'single', label: 'Single' }, { value: 'multiple', label: 'Multiple' }]), sel('appearance', 'Appearance', [{ value: 'boxed', label: 'Boxed' }, { value: 'plain', label: 'Plain' }]), sel('size', 'Size', [{ value: 'md', label: 'md' }, { value: 'sm', label: 'sm' }])],
  usage: { anatomy: [['Leading', 'Avatar or icon tile'], ['Text', 'Primary 0.875rem/500, secondary 0.75rem'], ['Meta', 'Amount, date or badge'], ['Actions', 'Icon buttons at the end']], when: ['A short set of records to scan or pick'], whenNot: ['Sorting and columns: use DataTable'], dos: ['Keep to two lines'], donts: ["Don't nest lists"],
    accessibility: ['A list; when selectable a listbox of options with aria-selected'] },
};

/* ---------------------------------------------------------------- Simple table */
interface EarnRow { type: string; hours: number; rate: number; amount: number; [k: string]: unknown }
const EARN: EarnRow[] = [{ type: 'Regular', hours: 40, rate: 26, amount: 1040 }, { type: 'Overtime', hours: 2.44, rate: 39, amount: 95.16 }, { type: 'Holiday', hours: 8, rate: 26, amount: 208 }];
const simpleTable: DocModel = {
  id: 'simple-table', name: 'Simple table', level: 'molecule', component: 'SimpleTable', exports: ['SimpleTable', 'SimpleColumn'], api: ['SimpleTableProps', 'SimpleColumn'],
  description: 'A short static table inside a modal, panel or card: breakdowns and summaries, with an optional totals row. No sorting or paging; for real data use DataTable.',
  mui: 'Table', defaults: { size: 'md' },
  render: p => W('34rem', <UI.SimpleTable<EarnRow> {...P(p)} label="Earnings breakdown" rows={EARN} columns={[{ key: 'type', header: 'Earning' }, { key: 'hours', header: 'Hours', type: 'hours', total: true }, { key: 'rate', header: 'Rate', type: 'currency' }, { key: 'amount', header: 'Amount', type: 'currency', total: true }]} />),
  toProps: r => ({ ...r, label: 'Earnings breakdown', rows: '{earnings}', columns: '{columns}' }),
  matrices: [{ id: 'size', title: 'Size', rows: { prop: 'size', label: 'Size', options: [{ value: 'md', label: 'md', description: 'Panels and cards.' }, { value: 'sm', label: 'sm', description: 'Modals and dense summaries.' }] }, cols: ONE }],
  playground: [sel('size', 'Size', [{ value: 'md', label: 'md' }, { value: 'sm', label: 'sm' }])],
  usage: { anatomy: [['Header', 'Grey, 0.875rem/600'], ['Rows', 'Numbers right-aligned, tabular'], ['Totals', 'Grey, semibold']], when: ['Up to ~15 rows of fixed data'], whenNot: ['Sorting, filtering, selection: use DataTable'], dos: ['Total money and hours'], donts: ["Don't put inputs in cells"], accessibility: ['A real table with a caption and column headers'] },
};

/* ---------------------------------------------------------------- Popover */
const popover: DocModel = {
  id: 'popover', name: 'Popover', level: 'molecule', component: 'Popover', exports: ['Popover'], api: ['PopoverProps'],
  description: 'Small non-modal content next to its trigger: details, help, a short form. For actions use DropdownMenu; for blocking tasks use Modal.',
  mui: 'Popover', defaults: { title: 'Overtime rule', footer: false },
  render: p => { const { footer, ...r } = p as { footer?: boolean }; return <UI.Popover {...P(r)} trigger={t => <UI.Button {...t} hierarchy="secondary-gray" trailingIcon="chevron-down">Overtime rule</UI.Button>}
    footer={footer ? close => <><UI.Button size="sm" hierarchy="secondary-gray" onClick={close}>Cancel</UI.Button><UI.Button size="sm" onClick={close}>Apply</UI.Button></> : undefined}>
    {footer ? <UI.NumberField label="Daily overtime after" format="hours" defaultValue={8} step={0.5} /> : 'Hours over 8 in a day and 40 in a week are paid at 1.5×. Set by the Carpenters Local 22 agreement.'}</UI.Popover>; },
  toProps: ({ footer, ...r }) => ({ trigger: '{props => <Button {...props}>Overtime rule</Button>}', ...r, footer: footer ? '{close => <Button onClick={close}>Apply</Button>}' : undefined }),
  matrices: [{ id: 'content', title: 'Content', description: 'Click the trigger to open.', rows: { prop: 'footer', label: 'Content', options: [{ value: false, label: 'Details', description: 'Read-only text.' }, { value: true, label: 'Short form', description: 'A field with Cancel / Apply.' }] }, cols: ONE }],
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, { kind: 'toggle', prop: 'footer', label: 'Form with footer' }],
  usage: { anatomy: [['Head', 'Title and close'], ['Body', 'Text or a field or two'], ['Footer', 'Optional actions']], when: ['Context that does not deserve a modal'], whenNot: ['Choosing an action: use DropdownMenu', 'Blocking tasks: use Modal'], dos: ['Keep it under 20rem wide'], donts: ["Don't put tables in a popover"], accessibility: ['A labelled dialog; focus moves in and returns to the trigger; Escape closes'] },
};

/* ---------------------------------------------------------------- Tree view */
const TREE: UI.TreeNode[] = [
  { id: 'j1', label: 'Harbourfront Tower B', children: [{ id: 'j1a', label: '16-120 Power' }, { id: 'j1b', label: '03-300 Concrete' }, { id: 'j1c', label: '06-100 Framing' }] },
  { id: 'j2', label: 'Riverside Clinic', children: [{ id: 'j2a', label: '06-100 Framing' }, { id: 'j2b', label: '09-900 Painting', disabled: true }] },
  { id: 'j3', label: 'Northgate Parking', children: [{ id: 'j3a', label: '31-000 Earthwork' }] },
];
function TreeDemo(p: Props) { const [s, set] = useState<string[]>(p.checkboxes ? ['j1a', 'j1b'] : ['j1a']); return W('22rem', <UI.TreeView {...P(p)} label="Jobs and cost codes" items={TREE} selected={s} onSelect={set} defaultExpanded={['j1', 'j2']} />); }
const treeView: DocModel = {
  id: 'tree-view', name: 'Tree view', level: 'organism', component: 'TreeView', exports: ['TreeView', 'TreeNode'], api: ['TreeViewProps', 'TreeNode'],
  description: 'Hierarchies to browse or pick from: jobs → cost codes, unions → locals, nested settings. Checkboxes pick branches; drag to reorder (Pro).',
  mui: 'MUI X RichTreeViewPro', defaults: { checkboxes: false },
  render: p => <TreeDemo key={JSON.stringify(p)} {...p} />,
  toProps: r => ({ ...r, label: 'Jobs and cost codes', items: '{jobs}', selected: '{selected}', onSelect: '{setSelected}' }),
  matrices: [{ id: 'mode', title: 'Selection', rows: { prop: 'checkboxes', label: 'Selection', options: [{ value: false, label: 'Navigate', description: 'One item at a time.' }, { value: true, label: 'Checkboxes', description: 'Pick branches; parents follow children.' }] }, cols: ONE }],
  configurations: { title: 'Configurations', items: [{ label: 'Reorderable', description: 'Drag items to reorder or move them under another parent (Pro).', props: { reorderable: true } }] },
  playground: [{ kind: 'toggle', prop: 'checkboxes', label: 'Checkboxes' }, { kind: 'toggle', prop: 'reorderable', label: 'Reorderable' }],
  usage: { anatomy: [['Branch', 'Chevron, label'], ['Leaf', 'Label, indented'], ['Selected', 'Blue tint'], ['Checkboxes', 'Optional']], when: ['Data that is genuinely hierarchical'], whenNot: ['Flat lists: use List or Select', 'Tabular rows with a hierarchy: use DataTable treeData'], dos: ['Open the branch that holds the selection'], donts: ["Don't go deeper than four levels"],
    accessibility: ['role="tree" with arrow-key navigation, typeahead and aria-expanded'] },
};

/* ---------------------------------------------------------------- Date-time pickers */
const dateTimePickers: DocModel = {
  id: 'date-time-picker', name: 'Date-time and time range pickers', level: 'molecule', component: 'DateTimePicker', exports: ['DateTimePicker', 'TimeRangePicker', 'DateTimeRangePicker'], api: ['DateTimePickerProps', 'TimeRangePickerProps', 'DateTimeRangePickerProps'],
  description: 'One moment (submission deadline), a time range (shift hours) or a date-time range (blackout window). Same trigger field as DatePicker.',
  mui: 'MUI X DesktopDateTimePicker · Pro DesktopTimeRangePicker, DesktopDateTimeRangePicker', defaults: { kind: 'datetime' },
  render: p => { const k = String(p.kind); return W('22rem', k === 'time' ? <UI.TimeRangePicker label="Shift hours" defaultValue={['07:00', '15:30']} timeZoneLabel="PT" />
    : k === 'range' ? <UI.DateTimeRangePicker label="Blackout window" defaultValue={['2026-12-24T18:00', '2026-12-26T06:00']} />
    : <UI.DateTimePicker label="Submission deadline" defaultValue="2026-10-14T17:00" timeZoneLabel="PT" />); },
  toProps: ({ kind }) => (kind === 'time' ? { label: 'Shift hours', value: '{["07:00", "15:30"]}', onChange: '{setShift}' } : kind === 'range' ? { label: 'Blackout window', value: '{window}', onChange: '{setWindow}' } : { label: 'Submission deadline', value: '"2026-10-14T17:00"', onChange: '{setDeadline}' }),
  matrices: [{ id: 'kind', title: 'Kinds', rows: { prop: 'kind', label: 'Kind', options: [
    { value: 'datetime', label: 'Date and time', description: 'DateTimePicker.', code: '<DateTimePicker />' }, { value: 'time', label: 'Time range', description: 'TimeRangePicker (Pro).', code: '<TimeRangePicker />' }, { value: 'range', label: 'Date-time range', description: 'DateTimeRangePicker (Pro).', code: '<DateTimeRangePicker />' }] }, cols: ONE }],
  playground: [sel('kind', 'Kind', [{ value: 'datetime', label: 'Date and time' }, { value: 'time', label: 'Time range' }, { value: 'range', label: 'Date-time range' }])],
  usage: { anatomy: [['Trigger', 'Field box with the formatted value'], ['Popup', 'Calendar and time lists']], when: ['A moment or window that needs both date and time'], whenNot: ['Dates only: use DatePicker or DateRangePicker'], dos: ['Show the time zone label'], donts: ["Don't ask for seconds"], accessibility: ['The trigger opens a dialog; calendars and lists are keyboard operable'] },
};

export const GAP_MODELS: DocModel[] = [numberField, chipToggle, slider, list, simpleTable, popover, dateTimePickers, treeView];
