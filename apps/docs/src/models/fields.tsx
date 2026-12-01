import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
/** Sample width in rem (fields fill their container). */
const W = (n: React.ReactNode, w = 17.5) => <div style={{ width: `${w}rem` }}>{n}</div>;

const FIELD_SIZES: Opt[] = [
  { value: 'sm', label: 'sm · 2.25rem', description: 'Filter bars, toolbars, table cells.' },
  { value: 'md', label: 'md · 2.5rem', description: 'Default: forms, panels, modals.' },
  { value: 'lg', label: 'lg · 3rem', description: 'Prominent modal forms only.' },
];
const VALUE_ROWS: Opt[] = [
  { value: 'placeholder', label: 'Placeholder', description: 'Empty, showing the hint text.' },
  { value: 'filled', label: 'Filled', description: 'Has a value.' },
];
const FIELD_STATES = ['default', 'hover', 'focus', 'error', 'disabled'];
const FIELD_MEASURE = [{ label: 'Height', prop: 'height', target: '.MuiOutlinedInput-root, .lds-fieldbox' }, { label: 'Padding (x)', prop: 'padding-left', target: '.MuiOutlinedInput-root, .lds-fieldbox' }, { label: 'Text', prop: 'font-size', target: 'input, .lds-fieldbox__value' }];
const FIELD_CONFLICTS = [
  { item: 'Height', figma: 'sm about 2.375rem / md about 2.75rem (padding + line height)', product: 'sm 36 / md 40 / lg 3rem', kept: 'Product' },
  { item: 'Value text', figma: '1rem regular', product: '0.875rem medium (placeholder 0.875rem regular)', kept: 'Product' },
  { item: 'Focus', figma: 'Grey 0.25rem ring (#e0e0e0)', product: 'Brand border + pale 0.25rem ring #f5f8ff', kept: 'Product' },
  { item: 'Hint text', figma: '0.875rem grey-600', product: '0.8125rem slate', kept: 'Product' },
];
const PEOPLE: UI.SelectOption[] = [
  { value: 'olivia', label: 'Olivia Rhye', meta: '@olivia', avatar: { name: 'Olivia Rhye' } }, { value: 'phoenix', label: 'Phoenix Baker', meta: '@phoenix', avatar: { name: 'Phoenix Baker' } },
  { value: 'lana', label: 'Lana Steiner', meta: '@lana', avatar: { name: 'Lana Steiner' } }, { value: 'demi', label: 'Demi Wilkinson', meta: '@demi', avatar: { name: 'Demi Wilkinson' } },
  { value: 'candice', label: 'Candice Wu', meta: '@candice', avatar: { name: 'Candice Wu' } }, { value: 'natali', label: 'Natali Craig', meta: '@natali', avatar: { name: 'Natali Craig' } },
];
const SAMPLE: UI.SelectOption[] = [
  { value: 'one', label: 'Option one' }, { value: 'two', label: 'Option two' }, { value: 'three', label: 'Option three' },
  { value: 'four', label: 'Option four' }, { value: 'five', label: 'Option five' }, { value: 'six', label: 'Option six', disabled: true },
];
const STATUSES: UI.SelectOption[] = [
  { value: 'active', label: 'Active', dot: 'success' }, { value: 'pending', label: 'Pending', dot: 'warning' }, { value: 'inactive', label: 'Inactive', dot: 'neutral' }, { value: 'failed', label: 'Failed', dot: 'danger' },
];
const GROUPED: UI.SelectOption[] = [
  { value: 'reg', label: 'Regular', group: 'Earnings' }, { value: 'ot', label: 'Overtime', group: 'Earnings' }, { value: 'bonus', label: 'Bonus', group: 'Earnings' },
  { value: '401k', label: '401(k)', group: 'Deductions' }, { value: 'med', label: 'Medical', group: 'Deductions' },
];
const OPTION_SETS: Record<string, UI.SelectOption[]> = { sample: SAMPLE, people: PEOPLE, statuses: STATUSES, grouped: GROUPED };

/* ---------------------------------------------------------------- Field */
const field: DocModel = {
  id: 'field', name: 'Field', level: 'molecule', component: 'Field', exports: ['Field'], api: ['FieldProps'],
  description: 'The frame every form control sits in: label, the control, and one message underneath. Text fields, selects, pickers and uploads all use it, so labels and messages look the same everywhere.',
  mui: 'FormControl + FormLabel + FormHelperText', figma: { page: 'Inputs', node: '85:1269', note: 'Label and hint text' },
  defaults: { label: 'Label', helperText: 'This is a hint text to help the user.' },
  render: p => W(<UI.Field {...P(p)}><UI.TextField aria-label="Sample" placeholder="Placeholder" /></UI.Field>, 20),
  matrices: [{ id: 'messages', title: 'Message types', description: 'One message at a time, in priority order: error, warning, info, helper.', rows: { prop: 'msg', label: 'Message', options: [
    { value: 'helper', label: 'Helper', description: 'Neutral guidance. Grey, no icon.', props: { helperText: 'This is a hint text to help the user.' }, code: 'helperText="…"' },
    { value: 'error', label: 'Error', description: 'Blocks saving. Says what is wrong and how to fix it.', props: { error: 'Enter a valid email address.' }, code: 'error="…"' },
    { value: 'warning', label: 'Warning', description: 'Allowed, but worth a second look.', props: { warning: 'This overrides the pay group rate.' }, code: 'warning="…"' },
    { value: 'info', label: 'Info', description: 'Context that changes nothing now.', props: { info: 'Changes apply from the next pay period.' }, code: 'info="…"' },
  ] }, cols: { kind: 'prop', prop: 'req', label: 'Label', options: [{ value: 'plain', label: 'Label' }, { value: 'required', label: 'Required + hint', props: { required: true, hint: 'Shown on the pay stub.' } }] } }],
  toProps: ({ msg: _m, req: _r, ...r }) => r,
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'helperText', label: 'Helper text' }, { kind: 'text', prop: 'error', label: 'Error' },
    { kind: 'text', prop: 'warning', label: 'Warning' }, { kind: 'text', prop: 'hint', label: 'Label tooltip' }, { kind: 'toggle', prop: 'required', label: 'Required' }],
  usage: {
    anatomy: [['Label', '0.875rem medium, 0.375rem above the control'], ['Required mark', 'Red asterisk'], ['Hint icon', 'Optional tooltip beside the label'], ['Control', 'Any field'], ['Message', '0.8125rem, one at a time'], ['Count', 'Optional, right-aligned']],
    when: ['Every form control. Lumber components already render a Field: pass label, helperText and error to them directly', 'Wrap a custom control that has no label of its own'],
    dos: ['Write labels as nouns in sentence case: "Pay group", not "Select pay group:"', 'Put format rules in helper text before people get it wrong', 'Write errors as instructions: "Enter a date after Oct 1"'],
    donts: ["Don't show more than one message", "Don't use placeholder text as the label", "Don't put red text in helper text; use error"],
    accessibility: ['The label is a real <label> tied to the control', 'Messages are linked with aria-describedby; errors also set aria-invalid', 'The hint icon is focusable and has the tooltip text as its name'],
  },
  conflicts: [FIELD_CONFLICTS[3]],
};

/* ---------------------------------------------------------------- Text field */
const textField: DocModel = {
  id: 'text-field', name: 'Text field', level: 'molecule', component: 'TextField', exports: ['TextField', 'TextArea', 'SearchField'], api: ['TextFieldProps', 'TextAreaProps'],
  description: 'A single line of text, number or currency. TextArea for longer notes; SearchField for search boxes in toolbars.',
  mui: 'OutlinedInput', figma: { page: 'Inputs', node: '1090:57817', note: 'Input field' },
  defaults: { label: 'Email', placeholder: 'olivia@lumberfi.com', size: 'md' },
  render: p => { const { value: v, ...r } = p as { value?: string }; return W(<UI.TextField key={String(v ?? '')} defaultValue={v ?? ''} {...P(r)} />); },
  toProps: ({ value, ...r }) => ({ ...r, defaultValue: value || undefined }),
  matrices: [
    { id: 'states', title: 'State × value', transpose: true, description: 'Each cell is the real field. Hover and focus are shown without interaction.', rows: { prop: 'value', label: 'Value', options: [
      { value: '', label: 'Placeholder', description: 'Empty, showing the hint text.', code: 'placeholder="…"' }, { value: 'olivia@lumberfi.com', label: 'Filled', description: 'Has a value.', code: 'defaultValue="…"' }] },
      cols: { kind: 'state', states: [...FIELD_STATES, 'readonly'] } },
  ],
  sizes: { prop: 'size', options: FIELD_SIZES, measure: FIELD_MEASURE },
  configurations: { title: 'Types', description: 'Figma input types, built from props.', items: [
    { label: 'Default', description: 'Label, field, helper text.', props: { helperText: 'We never share it.' } },
    { label: 'Icon leading', description: 'An icon that says what the field holds.', props: { leadingIcon: 'mail-01', label: 'Email' } },
    { label: 'Leading text', description: 'Fixed text before the value.', props: { label: 'Website', prefix: 'https://', placeholder: 'lumberfi.com' } },
    { label: 'Currency', description: 'Right-aligned digits with $.', props: { label: 'Hourly rate', format: 'currency', placeholder: '0.00' } },
    { label: 'Percent', description: 'Right-aligned digits with %.', props: { label: 'Tax rate', format: 'percent', placeholder: '0' } },
    { label: 'Suffix', description: 'Unit after the value.', props: { label: 'Hours', suffix: 'hrs', format: 'number', placeholder: '0' } },
    { label: 'Clearable', description: 'Clear button while there is a value.', props: { clearable: true }, render: () => W(<UI.TextField label="Email" clearable defaultValue="olivia@lumberfi.com" />), code: '<TextField label="Email" clearable defaultValue="…" />' },
    { label: 'Character count', description: 'For fields with a hard limit.', props: {}, render: () => W(<UI.TextField label="Pay stub memo" maxLength={40} showCount defaultValue="Retro pay for October" />), code: '<TextField label="Pay stub memo" maxLength={40} showCount />' },
    { label: 'Search field', description: 'Search icon, clear, 2.25rem. Toolbars and filter bars.', props: {}, render: () => W(<UI.SearchField aria-label="Search employees" placeholder="Search employees" />), code: '<SearchField aria-label="Search employees" placeholder="Search employees" />' },
    { label: 'Text area', description: 'Notes and reasons. 3 lines, resizable.', props: {}, render: () => W(<UI.TextArea label="Reason" placeholder="Explain the adjustment" maxLength={200} showCount />), code: '<TextArea label="Reason" maxLength={200} showCount />' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'placeholder', label: 'Placeholder' }, sel('size', 'Size', FIELD_SIZES),
    { kind: 'state', label: 'State', states: [...FIELD_STATES, 'readonly'] }, { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' },
    sel('format', 'Format', [{ value: 'text', label: 'Text' }, { value: 'currency', label: 'Currency' }, { value: 'percent', label: 'Percent' }, { value: 'number', label: 'Number' }]),
    { kind: 'text', prop: 'prefix', label: 'Prefix' }, { kind: 'text', prop: 'suffix', label: 'Suffix' }, { kind: 'text', prop: 'helperText', label: 'Helper text' },
    { kind: 'toggle', prop: 'clearable', label: 'Clearable' }, { kind: 'toggle', prop: 'required', label: 'Required' }],
  usage: {
    anatomy: [['Label', 'Above the field'], ['Leading icon or prefix', 'Optional'], ['Value or placeholder', '0.875rem'], ['Suffix, clear or edit icon', 'Optional'], ['Message', 'Helper, error, warning or info']],
    when: ['Short free text: names, emails, amounts, codes', 'TextArea for anything longer than a sentence', 'SearchField to filter a list or table'],
    whenNot: ['Choosing from known values: use Select or Combobox', 'Dates and times: use DatePicker or TimePicker'],
    dos: ['Use format="currency" for money so digits align right', 'Size the width to the expected value, not the column', 'Use 2.25rem (sm) only in filter bars and table cells'],
    donts: ["Don't disable a field to show a fixed value; use readOnlyDisplay", "Don't use the placeholder as the label", "Don't add a lock icon; Lumber uses the muted edit icon"],
    accessibility: ['Fields without a visible label need aria-label', 'Currency and percent set inputMode="decimal" for mobile keyboards', 'The clear button is named "Clear"'],
  },
  conflicts: FIELD_CONFLICTS,
};

/* ---------------------------------------------------------------- Select */
const select: DocModel = {
  id: 'select', name: 'Select', level: 'molecule', component: 'Select', exports: ['Select', 'Combobox', 'SelectOption'], api: ['SingleSelectProps', 'MultiSelectProps', 'ComboboxProps'],
  description: 'Choose one or many values from a list. The menu always has a search bar (lists of five or fewer may turn it off). Combobox types straight into the field.',
  mui: 'Popper + Autocomplete (Combobox: Autocomplete)', figma: { page: 'Dropdowns', node: '3281:377673', note: 'Input dropdown' },
  defaults: { label: 'Team member', placeholder: 'Select team member', size: 'md', set: 'people', searchable: true },
  render: p => { const { set, value: v, ...r } = p as { set?: string; value?: string }; return W(<UI.Select key={String(v)} options={OPTION_SETS[set || 'people']} defaultValue={v || null} {...P(r)} />); },
  toProps: ({ set: _s, value, searchable, ...r }) => ({ ...r, options: '{options}', defaultValue: value || undefined, searchable: searchable === false ? '{false}' : undefined }),
  matrices: [
    { id: 'states', title: 'State × value', transpose: true, rows: { prop: 'value', label: 'Value', options: [
      { value: '', label: 'Placeholder', description: 'Nothing chosen yet.', code: 'value={null}' }, { value: 'olivia', label: 'Filled', description: 'Shows the choice, with its avatar or dot.', code: 'value="olivia"' }] },
      cols: { kind: 'state', states: FIELD_STATES } },
    { id: 'types', title: 'Figma types', description: 'The option content decides the trigger: avatars and dots repeat in the field.', rows: { prop: 'set', label: 'Type', options: [
      { value: 'sample', label: 'Default', description: 'Text options.', props: { label: 'Option', placeholder: 'Select option' }, code: 'options={[{ value, label }]}' },
      { value: 'people', label: 'Avatar leading', description: 'People, with @handle as supporting text.', code: 'avatar={{ name }} meta="@handle"' },
      { value: 'statuses', label: 'Dot leading', description: 'Statuses with their colour.', props: { label: 'Status', placeholder: 'Select status' }, code: 'dot="success"' },
      { value: 'grouped', label: 'Grouped', description: 'Long lists split under headings.', props: { label: 'Pay type', placeholder: 'Select pay type' }, code: 'group="Earnings"' }] },
      cols: { kind: 'prop', prop: 'v', label: 'Value', options: [{ value: 'empty', label: 'Placeholder' }, { value: 'filled', label: 'Filled', props: {} }] } },
  ],
  sizes: { prop: 'size', options: FIELD_SIZES, measure: FIELD_MEASURE.slice(0, 2), fixed: { value: 'olivia' } },
  configurations: { title: 'Variants', items: [
    { label: 'Single', description: 'Picking an option closes the menu. Arrow keys move, Enter picks, Escape closes.', props: {}, render: () => W(<UI.Select label="Team member" options={PEOPLE} defaultValue="olivia" />), code: '<Select label="Team member" options={people} />' },
    { label: 'Multi', description: 'Checkboxes; the menu stays open. The field shows two chips and "+N".', props: {}, render: () => W(<UI.Select isMulti label="Team members" options={PEOPLE} defaultValue={['olivia', 'lana', 'demi']} />), code: '<Select isMulti label="Team members" options={people} />' },
    { label: 'Combobox', description: 'Type in the field to filter. For long lists people search by name.', props: {}, render: () => W(<UI.Combobox label="Employee" options={PEOPLE} placeholder="Search employees" />), code: '<Combobox label="Employee" options={people} />' },
    { label: 'Icon leading', description: 'An icon in the trigger.', props: {}, render: () => W(<UI.Select label="Location" leadingIcon="marker-pin-01" options={SAMPLE} />), code: '<Select leadingIcon="marker-pin-01" … />' },
    { label: 'No search', description: 'Five options or fewer only.', props: {}, render: () => W(<UI.Select label="Status" searchable={false} options={STATUSES} />), code: '<Select searchable={false} … />' },
    { label: 'Loads from the server', description: 'loadOptions runs as people type (debounced) for long lists such as 400+ employees; "Loading…" while it waits.', props: {}, render: () => W(<UI.Select label="Employee" options={[]} loadOptions={q => new Promise(r => setTimeout(() => r(PEOPLE.filter(o => o.label.toLowerCase().includes(q.toLowerCase()))), 400))} />), code: '<Select label="Employee" options={[]} loadOptions={query => api.searchEmployees(query)} />' },
    { label: 'Creatable', description: 'When nothing matches exactly, "Add “…”" creates the option (new cost code, new tag).', props: {}, render: () => W(<UI.Select label="Cost code" options={SAMPLE} creatable={{ onCreate: t => ({ value: t.toLowerCase().replace(/\W+/g, '-'), label: t }) }} />), code: '<Select creatable={{ onCreate: text => createCostCode(text) }} … />' },
  ] },
  playground: [sel('set', 'Options', [{ value: 'people', label: 'People (avatar)' }, { value: 'sample', label: 'Text' }, { value: 'statuses', label: 'Statuses (dot)' }, { value: 'grouped', label: 'Grouped' }]),
    { kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'placeholder', label: 'Placeholder' }, sel('size', 'Size', FIELD_SIZES),
    { kind: 'state', label: 'State', states: FIELD_STATES }, { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' }, { kind: 'toggle', prop: 'isMulti', label: 'Multi' },
    { kind: 'toggle', prop: 'searchable', label: 'Search bar' }, { kind: 'text', prop: 'helperText', label: 'Helper text' }],
  usage: {
    anatomy: [['Trigger', 'Field box with the value or placeholder and a chevron'], ['Menu', '0.375rem below, overlay shadow, 17.5rem tall then scrolls'], ['Search bar', 'Filters as you type'], ['Options', 'Text, avatar, icon or dot, with supporting text'], ['Selected', 'Blue tint and check (single) or checkbox (multi)']],
    when: ['Choosing from a known list of more than three options', 'Multi for filters and assignments'],
    whenNot: ['Two or three options: use RadioGroup or SegmentedControl', 'Actions (Export, Delete): use DropdownMenu'],
    dos: ['Keep the search bar unless the list has five options or fewer', 'Group long lists under headings', 'Use supporting text to separate similar names'],
    donts: ["Don't put actions in a Select", "Don't use a native <select>", "Don't truncate options people need to compare; widen the menu"],
    accessibility: ['The trigger is a button with aria-haspopup="listbox" and aria-expanded', 'Focus moves to the search bar; arrows move through options; Enter picks; Escape closes and returns focus', 'Selected options carry aria-selected'],
  },
  conflicts: [{ item: 'Option text', figma: '1rem medium + 1rem supporting', product: '0.875rem regular + 0.8125rem supporting', kept: 'Product' },
    { item: 'Selected option', figma: 'Grey hover fill + check', product: 'Blue tint (#f5f8ff) + blue check', kept: 'Product' }, FIELD_CONFLICTS[0], FIELD_CONFLICTS[2]],
};
select.matrices[1].cols = { kind: 'prop', prop: 'value', label: 'Value', options: [{ value: '', label: 'Placeholder' }, { value: '__first', label: 'Filled' }] };
const selRender = select.render;
select.render = p => { const q = { ...p } as Props & { set?: string; value?: string }; if (q.value === '__first') q.value = OPTION_SETS[q.set || 'people'][1].value; return selRender(q); };

/* ---------------------------------------------------------------- Date picker */
function PickerDemo({ kind, ...p }: Props & { kind: 'date' | 'range' | 'time' }) {
  if (kind === 'range') return <UI.DateRangePicker {...P(p)} />;
  if (kind === 'time') return <UI.TimePicker {...P(p)} />;
  return <UI.DatePicker {...P(p)} />;
}
const PICKER_STATES = FIELD_STATES;
const datePicker: DocModel = {
  id: 'date-picker', name: 'Date picker', level: 'molecule', component: 'DatePicker', exports: ['DatePicker'], api: ['DatePickerProps'],
  description: 'Pick one date from a calendar. The field shows it as "Oct 30, 2026" (or "Fri, Oct 30"). Picking a day closes the calendar.',
  mui: 'MUI X DesktopDatePicker (button field)', figma: { page: 'Date pickers', node: '1143:85678' },
  defaults: { label: 'Pay date', size: 'md' },
  render: p => { const { value: v, open, ...r } = p as { value?: string; open?: boolean }; return W(<PickerDemo key={`${v}-${open}`} kind="date" defaultValue={v || null} defaultOpen={!!open} {...P(r)} />); },
  toProps: ({ value, open: _o, ...r }) => ({ ...r, defaultValue: value || undefined }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'value', label: 'Value', options: [
    { value: '', label: 'Placeholder', description: 'No date yet.', code: 'value={null}' }, { value: '2026-10-30', label: 'Filled', description: 'Formatted with lib/format.', code: 'value="2026-10-30"' }] }, cols: { kind: 'state', states: PICKER_STATES } }],
  sizes: { prop: 'size', options: FIELD_SIZES, measure: FIELD_MEASURE.slice(0, 2), fixed: { value: '2026-10-30' } },
  configurations: { title: 'Options', items: [
    { label: 'With weekday', description: 'Schedules and pay dates where the day matters.', props: { value: '2026-10-30', weekday: true } },
    { label: 'Without year', description: 'When the page already shows the year.', props: { value: '2026-10-30', showYear: false } },
    { label: 'Limits', description: 'min and max grey out other dates.', props: { value: '2026-10-15', min: '2026-10-01', max: '2026-10-31' } },
    { label: 'Disabled dates', description: 'isDisabled blocks holidays or closed periods (weekends here).', props: { value: '2026-10-15' }, render: () => W(<UI.DatePicker label="Pay date" defaultValue="2026-10-15" isDisabled={d => [0, 6].includes(new Date(d + 'T12:00').getDay())} />), code: '<DatePicker isDisabled={iso => isWeekend(iso)} />' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, sel('size', 'Size', FIELD_SIZES), { kind: 'state', label: 'State', states: PICKER_STATES },
    { kind: 'toggle', prop: 'weekday', label: 'Weekday' }, { kind: 'toggle', prop: 'open', label: 'Open the calendar' }],
  usage: {
    anatomy: [['Trigger', 'Field box with the date and a calendar icon'], ['Calendar', 'One month; today outlined in blue; the chosen day filled'], ['Header', 'Month and year with previous and next']],
    when: ['A single date: pay date, effective date, hire date'],
    whenNot: ['A period: use DateRangePicker', 'Dates far in the past such as birthdays: a TextField with a date format is faster'],
    dos: ['Block dates that cannot be chosen instead of erroring after', 'Use the weekday when the day of the week matters'],
    donts: ["Don't make people type dates in a format they have to guess", "Don't hide the year when the date could be in another year"],
    accessibility: ['The trigger is a button with aria-haspopup="dialog"', 'Arrow keys move by day, Page Up/Down by month, Enter picks, Escape closes', 'Today and the selected day are announced'],
  },
  conflicts: [{ item: 'Footer', figma: 'Today button, date input, Cancel and Apply', product: 'Closes on pick, no footer', kept: 'Product' },
    { item: 'Day cell', figma: '2.5rem circle', product: '2.25rem, 0.5rem radius', kept: 'Product' }],
};

const dateRange: DocModel = {
  ...datePicker, id: 'date-range-picker', name: 'Date range picker', component: 'DateRangePicker', exports: ['DateRangePicker', 'RANGE_PRESETS'], api: ['DateRangePickerProps'],
  description: 'Pick a start and end date: pay periods and report ranges. Two months side by side, with optional presets. The field shows "Oct 1 – Oct 15, 2026".',
  mui: 'MUI X Pro DesktopDateRangePicker (button field)', figma: { page: 'Date pickers', node: '1143:85678', note: 'Range with presets' },
  defaults: { label: 'Pay period', size: 'md' },
  render: p => { const { value: v, open, ...r } = p as { value?: string; open?: boolean }; return W(<PickerDemo key={`${v}-${open}`} kind="range" defaultValue={v ? ['2026-10-01', '2026-10-15'] : [null, null]} defaultOpen={!!open} {...P(r)} />, 18.75); },
  toProps: ({ value, open: _o, ...r }) => ({ ...r, defaultValue: value ? ['2026-10-01', '2026-10-15'] : undefined }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'value', label: 'Value', options: [
    { value: '', label: 'Placeholder', description: 'No range yet.', code: 'value={[null, null]}' }, { value: 'set', label: 'Filled', description: 'En dash, year once.', code: 'value={["2026-10-01", "2026-10-15"]}' }] }, cols: { kind: 'state', states: PICKER_STATES } }],
  sizes: { prop: 'size', options: FIELD_SIZES, measure: FIELD_MEASURE.slice(0, 2), fixed: { value: 'set' } },
  configurations: { title: 'Options', items: [
    { label: 'Two months', description: 'Default (Figma). Reports and pay periods.', props: { value: 'set' } },
    { label: 'One month', description: 'Narrow side panels.', props: { value: 'set', calendars: 1 } },
    { label: 'Presets', description: 'Today, Yesterday, This week… beside the calendars (Figma).', props: { value: 'set', presets: true } },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, sel('size', 'Size', FIELD_SIZES), { kind: 'state', label: 'State', states: PICKER_STATES },
    sel('calendars', 'Months', [{ value: 2, label: '2' }, { value: 1, label: '1' }]), { kind: 'toggle', prop: 'presets', label: 'Presets' }, { kind: 'toggle', prop: 'open', label: 'Open the calendar' }],
  usage: { ...datePicker.usage,
    anatomy: [['Trigger', 'Field box with the range and a calendar icon'], ['Presets', 'Optional list on the left'], ['Calendars', 'Two months; the range is tinted between the filled ends']],
    when: ['Pay periods, report ranges, time-off spans'], whenNot: ['A single date: use DatePicker'],
    dos: ['Offer presets on reports', 'Use one month inside narrow panels'], donts: ["Don't use two DatePickers for a range", "Don't repeat the year on both ends"] },
  conflicts: [{ item: 'Footer', figma: 'Start/end inputs, Cancel and Apply', product: 'Closes when the end date is picked', kept: 'Product' }],
};

const timePicker: DocModel = {
  ...datePicker, id: 'time-picker', name: 'Time picker', component: 'TimePicker', exports: ['TimePicker'], api: ['TimePickerProps'],
  description: 'Pick a time from one scrolling list at a fixed step (15 minutes by default). The field shows "9:00 AM", with a time zone if given.',
  mui: 'MUI X DesktopTimePicker (button field, single-column list)', figma: undefined,
  defaults: { label: 'Shift start', size: 'md' },
  render: p => { const { value: v, open, ...r } = p as { value?: string; open?: boolean }; return W(<PickerDemo key={`${v}-${open}`} kind="time" defaultValue={v || null} defaultOpen={!!open} {...P(r)} />); },
  toProps: ({ value, open: _o, ...r }) => ({ ...r, defaultValue: value || undefined }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'value', label: 'Value', options: [
    { value: '', label: 'Placeholder', description: 'No time yet.', code: 'value={null}' }, { value: '09:00', label: 'Filled', description: '12-hour with AM/PM.', code: 'value="09:00"' }] }, cols: { kind: 'state', states: PICKER_STATES } }],
  sizes: { prop: 'size', options: FIELD_SIZES.slice(0, 2), measure: FIELD_MEASURE.slice(0, 2), fixed: { value: '09:00' } },
  configurations: { title: 'Options', items: [
    { label: 'Time zone', description: 'When people work across zones.', props: { value: '09:00', timeZoneLabel: 'PT' } },
    { label: '30-minute steps', description: 'Coarser lists for scheduling.', props: { value: '09:30', step: 30 } },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, sel('size', 'Size', FIELD_SIZES.slice(0, 2)), { kind: 'state', label: 'State', states: PICKER_STATES },
    sel('step', 'Step', [{ value: 15, label: '15 min' }, { value: 5, label: '5 min' }, { value: 30, label: '30 min' }, { value: 60, label: '60 min' }]), { kind: 'text', prop: 'timeZoneLabel', label: 'Time zone' }, { kind: 'toggle', prop: 'open', label: 'Open the list' }],
  usage: { ...datePicker.usage,
    anatomy: [['Trigger', 'Field box with the time and a clock icon'], ['List', 'One column at the chosen step; the chosen time filled']],
    when: ['Shift and schedule times'], whenNot: ['Durations: use a TextField with suffix "hrs"'],
    dos: ['Show the time zone when people work across zones'], donts: ["Don't use steps finer than the business needs"] },
  conflicts: [{ item: 'Figma', figma: 'No time picker in the library', product: 'Single-column list (v1)', kept: 'Product' }],
};

/* ---------------------------------------------------------------- File upload */
function UploadDemo(p: Props & { demo?: string }) {
  const presets: Record<string, UI.UploadedFile[]> = {
    empty: [],
    uploading: [{ id: '1', name: 'W-4 2026.pdf', size: 204800, progress: 40 }],
    done: [{ id: '1', name: 'W-4 2026.pdf', size: 204800 }, { id: '2', name: 'timesheet-oct.csv', size: 48200 }],
    failed: [{ id: '1', name: 'W-4 2026.pdf', size: 204800, error: 'Upload failed, please try again' }],
  };
  const [files, setFiles] = useState<UI.UploadedFile[]>(presets[p.demo || 'empty'] ?? []);
  const { demo: _d, ...r } = p;
  return <div style={{ width: '23.75rem' }}><UI.FileUpload {...P(r)} files={files} onRemove={id => setFiles(f => f.filter(x => x.id !== id))} onRetry={id => setFiles(f => f.map(x => x.id === id ? { ...x, error: undefined, progress: 10 } : x))}
    onFiles={list => setFiles(f => [...f, ...list.map((x, i) => ({ id: `${Date.now()}-${i}`, name: x.name, size: x.size, progress: 0 }))])} /></div>;
}
const fileUpload: DocModel = {
  id: 'file-upload', name: 'File upload', level: 'molecule', component: 'FileUpload', exports: ['FileUpload', 'UploadedFile', 'formatBytes'], api: ['FileUploadProps', 'UploadedFile'],
  description: 'A drop zone that also opens the file picker, then one row per file with progress, a failed state with "Try again", and remove. The app does the uploading and passes progress back.',
  mui: 'Custom (ButtonBase-like zone, LinearProgress)', figma: { page: 'File upload', node: '1157:90306' },
  defaults: { label: 'Documents', hint: 'PDF, PNG or CSV up to 10 MB', demo: 'empty' },
  render: p => <UploadDemo key={String(p.demo)} {...p} />,
  toProps: ({ demo: _d, ...r }) => ({ ...r, files: '{files}', onFiles: '{upload}' }),
  matrices: [{ id: 'states', title: 'Drop zone states', transpose: true, stateNotes: { hover: 'Pointer over, or a file dragged over the zone.', error: 'Field-level error, e.g. a required attachment is missing.' }, rows: { prop: 'demo', label: 'Files', options: [{ value: 'empty', label: 'No files', description: 'Only the drop zone.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus', 'error', 'disabled'] } },
  { id: 'files', title: 'File rows', transpose: false, rows: { prop: 'demo', label: 'File state', options: [
    { value: 'uploading', label: 'Uploading', description: 'Progress bar and percentage.' }, { value: 'done', label: 'Uploaded', description: 'Green check; remove on the right.' },
    { value: 'failed', label: 'Failed', description: 'Red row, reason, and Try again.' }] }, cols: { kind: 'state', states: ['default'] } }],
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'hint', label: 'Hint' }, sel('demo', 'Files', [{ value: 'empty', label: 'None' }, { value: 'uploading', label: 'Uploading' }, { value: 'done', label: 'Uploaded' }, { value: 'failed', label: 'Failed' }]),
    { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'error', 'disabled'] }, { kind: 'toggle', prop: 'multiple', label: 'Multiple files' }],
  usage: {
    anatomy: [['Drop zone', 'Dashed border; turns blue on hover and drag'], ['Prompt', '"Click to upload or drag and drop" with types and size'], ['File row', 'Type icon, name, size, then progress, check or error'], ['Actions', 'Try again on failure; remove']],
    when: ['Attaching documents: tax forms, receipts, timesheet imports'],
    dos: ['Say the accepted types and size limit in hint', 'Explain failures in the row ("File is larger than 10 MB")', 'Keep failed files listed so people can retry'],
    donts: ["Don't upload silently: show progress", "Don't clear the list on error"],
    accessibility: ['The zone is a real button; Enter or Space opens the picker', 'Progress bars are labelled with the file name', 'Remove buttons are named "Remove <file>"'],
  },
  conflicts: [{ item: 'Prompt', figma: '"Drag & Drop your file … or browse files"', product: '"Click to upload or drag and drop"', kept: 'Product' },
    { item: 'File type badge', figma: 'Coloured PDF/MP4 file badges', product: 'Brand file icon', kept: 'Product (no file badges in the icon set)' }],
};

export const FIELD_MODELS: DocModel[] = [field, textField, select, datePicker, dateRange, timePicker, fileUpload];
