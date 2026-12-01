import React from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;

/* ---------------------------------------------------------------- shared option lists */
const HIERARCHIES: Opt[] = [
  { value: 'primary', label: 'Primary', description: 'The one main action in a region: Submit, Save, Approve.' },
  { value: 'secondary-gray', label: 'Secondary gray', description: 'Every other action next to a primary: Cancel, Export, Save draft.' },
  { value: 'secondary-color', label: 'Secondary color', description: 'A blue outlined alternative when an action needs more weight than gray.' },
  { value: 'tertiary-gray', label: 'Tertiary gray', description: 'Low-emphasis actions with no border: toolbar tools, Clear.' },
  { value: 'tertiary-color', label: 'Tertiary color', description: 'Low-emphasis brand action with no border: Add row.' },
  { value: 'link-color', label: 'Link color', description: 'An action that reads as text inside content: View history.' },
  { value: 'link-gray', label: 'Link gray', description: 'A quiet text action: Reset all.' },
];
const BTN_SIZES: Opt[] = [
  { value: 'xs', label: 'xs · 2rem', description: 'Actions inside table rows.' }, { value: 'sm', label: 'sm · 2.25rem', description: 'Toolbars and filter bars.' },
  { value: 'md', label: 'md · 2.5rem', description: 'Default.' }, { value: 'lg', label: 'lg · 2.75rem', description: 'The single prominent action on a page.' },
  { value: 'xl', label: 'xl · 3rem', description: 'Hero CTAs, empty states.' },
];
const ICON_OPTS: Opt[] = [{ value: '', label: 'None' }];
const BADGE_STATUS: Opt[] = [
  { value: 'neutral', label: 'Neutral', description: 'Draft, inactive, ended.' }, { value: 'information', label: 'Information', description: 'In review, processing, scheduled.' },
  { value: 'success', label: 'Success', description: 'Approved, paid, active.' }, { value: 'warning', label: 'Warning', description: 'Pending, needs attention, rejected by a person.' },
  { value: 'danger', label: 'Danger', description: 'Errors only: failed, blocked.' }, { value: 'discovery', label: 'Discovery', description: 'Overridden or unusual: Different, time off types.' },
];
const BADGE_CATEGORY: Opt[] = [
  { value: 'blue-light', label: 'Blue light', description: 'Category colour, no status meaning.' }, { value: 'indigo', label: 'Indigo', description: 'Category colour.' },
  { value: 'pink', label: 'Pink', description: 'Category colour.' }, { value: 'orange', label: 'Orange', description: 'Category colour.' }, { value: 'gray-blue', label: 'Gray blue', description: 'Category colour.' },
];
const BADGE_VARIANTS: Opt[] = [
  { value: 'subtle', label: 'Subtle', description: 'Tinted fill and border. Default for statuses (Figma Pill color / Badge color).' },
  { value: 'outline', label: 'Outline', description: 'Border only, for lighter emphasis (Figma Pill outline).' },
  { value: 'bold', label: 'Bold', description: 'Solid fill for counts and alerts that must stand out.' },
  { value: 'modern', label: 'Modern', description: 'White with a coloured dot, square: dense tables (Figma Badge modern).' },
];
const TONES: Opt[] = ['information', 'success', 'warning', 'danger', 'neutral', 'brand'].map(t => ({ value: t, label: t[0].toUpperCase() + t.slice(1) }));
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });

/* ---------------------------------------------------------------- Button */
const button: DocModel = {
  id: 'button', name: 'Button', level: 'atom', component: 'Button', exports: ['Button', 'ButtonGroup'], api: ['ButtonProps', 'ButtonGroupProps'],
  description: 'A button triggers an action. Seven Figma hierarchies, a destructive flag, five sizes, and leading or trailing icons or a dot.',
  mui: 'Button', figma: { page: 'Buttons', node: '1:1183' },
  defaults: { children: 'Button CTA', hierarchy: 'primary', size: 'md' }, childrenProp: 'children',
  render: p => <UI.Button {...P(p)} />,
  matrices: [
    { id: 'states', title: 'Hierarchy × state', description: 'Each cell is the real component in that state. Hover, pressed and focus are rendered without interaction so they can be compared side by side.',
      rows: { prop: 'hierarchy', label: 'Hierarchy', options: HIERARCHIES }, cols: { kind: 'state', states: ['default', 'hover', 'pressed', 'focus', 'disabled', 'loading'] } },
    { id: 'destructive', title: 'Destructive × state', description: 'destructive switches any hierarchy to the error colours. Use it for delete, remove and other irreversible actions.',
      rows: { prop: 'hierarchy', label: 'Hierarchy', options: HIERARCHIES.filter(h => h.value !== 'tertiary-color' && h.value !== 'link-gray').map(h => ({ ...h, description: undefined })) },
      cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] }, fixed: { destructive: true, children: 'Delete' } },
  ],
  sizes: { prop: 'size', options: BTN_SIZES, measure: [{ label: 'Height', prop: 'height' }, { label: 'Padding (x)', prop: 'padding-left' }, { label: 'Text', prop: 'font-size' }, { label: 'Icon', prop: 'width', target: 'svg' }], fixed: { leadingIcon: 'plus' } },
  configurations: { title: 'Icons and content', description: 'Icons are 1rem at xs and sm, 1.25rem from md up, 0.5rem from the label.', items: [
    { label: 'Text only', description: 'Default.', props: {} },
    { label: 'Leading icon', description: 'Reinforces the action: Add, Download.', props: { leadingIcon: 'plus' } },
    { label: 'Trailing icon', description: 'Opens something: a menu (chevron) or a new tab.', props: { trailingIcon: 'chevron-down' } },
    { label: 'Leading and trailing', description: 'Rare: an icon action that also opens a menu.', props: { leadingIcon: 'download', trailingIcon: 'chevron-down', children: 'Export' } },
    { label: 'Dot leading', description: 'A status dot before the label (Figma Dot leading).', props: { dot: true, children: 'Live' } },
    { label: 'Full width', description: 'Fills its container: narrow panels and mobile.', props: { fullWidth: true } },
    { label: 'Icon only', description: 'Use Icon button: it requires an accessible name.', props: {}, render: () => <UI.IconButton icon="plus" label="Add" hierarchy="primary" />, code: '<IconButton icon="plus" label="Add" hierarchy="primary" />' },
  ] },
  playground: [sel('hierarchy', 'Hierarchy', HIERARCHIES), { kind: 'toggle', prop: 'destructive', label: 'Destructive' }, sel('size', 'Size', BTN_SIZES), { kind: 'state', label: 'State', states: ['default', 'hover', 'pressed', 'focus', 'disabled', 'loading'] },
    { kind: 'text', prop: 'children', label: 'Label' }, { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' }, { kind: 'icon', prop: 'trailingIcon', label: 'Trailing icon' }, { kind: 'toggle', prop: 'dot', label: 'Dot leading' }, { kind: 'toggle', prop: 'fullWidth', label: 'Full width' }],
  usage: {
    anatomy: [['Container', '0.5rem radius, xs shadow on bordered hierarchies'], ['Label', '0.875rem semibold (1rem at lg and xl)'], ['Leading icon or dot', 'Optional'], ['Trailing icon', 'Optional']],
    when: ['Any action the user takes'], whenNot: ['Navigating to another page: Link', 'Choosing an option: Radio group or Segmented control'],
    dos: ['One primary per region; put it last in the group', 'xs in table rows so rows keep their height', 'destructive for irreversible actions, with a confirmation'],
    donts: ['Two primaries side by side', 'Passing sx or styling an MUI Button directly', 'An icon-only Button: use Icon button'],
    accessibility: ['Real button element from MUI ButtonBase', 'Keyboard focus shows a 0.125rem brand outline', 'loading sets aria-busy and blocks clicks'],
  },
  conflicts: [
    { item: 'Primary hover', figma: 'Lighter blue #84adff', product: 'Darker blue #0040c1 (all payroll prototypes)', kept: 'Product' },
    { item: 'Focus', figma: 'Grey 0.25rem ring #e0e0e0', product: '0.125rem blue outline (meets WCAG focus visibility)', kept: 'Product' },
    { item: 'Tertiary and link colour text', figma: 'Grey #555 (Figma Primary ramp is grey)', product: 'Lumber blue', kept: 'Product' },
    { item: 'Text button height', figma: '2.0625 / 2.3125 / 2.4375 / 2.6875rem (line-height normal)', product: '2.25 / 2.5 / 2.75 / 3rem, equal to icon-only sizes', kept: 'Product' },
  ],
};

/* ---------------------------------------------------------------- Icon button */
const iconButton: DocModel = {
  id: 'icon-button', name: 'Icon button', level: 'atom', component: 'IconButton', exports: ['IconButton'], api: ['IconButtonProps'],
  description: 'An icon-only button for well-known actions: close, more, edit, history. Same hierarchies and sizes as Button, and always named.',
  mui: 'IconButton', figma: { page: 'Buttons', note: 'Icon = Only' },
  defaults: { icon: 'settings', label: 'Settings', hierarchy: 'tertiary-gray', size: 'md' },
  render: p => <UI.IconButton {...P(p)} />,
  matrices: [
    { id: 'states', title: 'Hierarchy × state', rows: { prop: 'hierarchy', label: 'Hierarchy', options: [...HIERARCHIES.filter(h => !String(h.value).startsWith('link')), { value: 'inverse', label: 'Inverse', description: 'On dark surfaces such as the top navigation.' }] },
      cols: { kind: 'state', states: ['default', 'hover', 'pressed', 'focus', 'disabled'] } },
  ],
  sizes: { prop: 'size', options: BTN_SIZES, measure: [{ label: 'Size', prop: 'width' }, { label: 'Icon', prop: 'width', target: 'svg' }, { label: 'Radius', prop: 'border-radius' }] },
  playground: [sel('hierarchy', 'Hierarchy', [...HIERARCHIES.filter(h => !String(h.value).startsWith('link')), { value: 'inverse', label: 'Inverse' }]), { kind: 'toggle', prop: 'destructive', label: 'Destructive' }, sel('size', 'Size', BTN_SIZES),
    { kind: 'state', label: 'State', states: ['default', 'hover', 'pressed', 'focus', 'disabled'] }, { kind: 'icon', prop: 'icon', label: 'Icon' }, { kind: 'text', prop: 'label', label: 'Accessible name' }],
  usage: { anatomy: [['Container', 'Square, equal to the button height'], ['Icon', '1rem at xs and sm, 1.25rem from md']], when: ['Close, more actions, row tools, top navigation'], dos: ['Name every icon button (label)', 'Pair with a tooltip when the icon is not universal'], donts: ['An icon button for the main action'], accessibility: ['label becomes aria-label and the native title'] },
};

/* ---------------------------------------------------------------- Badge */
const badge: DocModel = {
  id: 'badge', name: 'Badge', level: 'atom', component: 'Badge', exports: ['Badge', 'StatusBadge', 'STATUS'], api: ['BadgeProps'],
  description: 'A badge shows a status, a count, a category or a removable value. Four variants, pill or square, three sizes, eleven colours.',
  mui: 'Chip', figma: { page: 'Badges', node: '1046:3819' },
  defaults: { children: 'Label', color: 'success', variant: 'subtle', shape: 'pill', size: 'md' }, childrenProp: 'children',
  render: p => <UI.Badge {...P(p)} />,
  // Icon-only badges have no visible text: the label prop names them, so the code omits children.
  toProps: p => (p.iconOnly ? { ...p, children: undefined } : p),
  matrices: [
    { id: 'status', title: 'Status colour × variant', description: 'Status colours carry meaning. Use the same colour for the same status everywhere (StatusBadge does this for you).',
      rows: { prop: 'color', label: 'Colour', options: BADGE_STATUS }, cols: { kind: 'prop', prop: 'variant', label: 'Variant', options: BADGE_VARIANTS }, fixed: { dot: true } },
    { id: 'category', title: 'Category colour × variant', description: 'Category colours label groups such as earning types or departments. They say nothing about status.',
      rows: { prop: 'color', label: 'Colour', options: BADGE_CATEGORY }, cols: { kind: 'prop', prop: 'variant', label: 'Variant', options: BADGE_VARIANTS } },
    { id: 'shape', title: 'Shape × size', description: 'Pills are fully rounded; squares have 0.375rem corners. Counts of up to three characters become circles on a pill.',
      rows: { prop: 'shape', label: 'Shape', options: [{ value: 'pill', label: 'Pill', description: 'Statuses and counts.' }, { value: 'square', label: 'Square', description: 'Categories, table cells, tab counts.' }] },
      cols: { kind: 'prop', prop: 'size', label: 'Size', options: [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }] }, fixed: { color: 'information' } },
  ],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm', description: '0.75rem text. Tables, tab counts.' }, { value: 'md', label: 'md', description: '0.875rem text. Default.' }, { value: 'lg', label: 'lg', description: '0.875rem text, roomier. Page headers.' }],
    measure: [{ label: 'Height', prop: 'height' }, { label: 'Padding (x)', prop: 'padding-left' }, { label: 'Text', prop: 'font-size' }] },
  configurations: { title: 'Content', items: [
    { label: 'Text', description: 'Default.', props: {} },
    { label: 'Dot', description: 'Status that changes over time.', props: { dot: true } },
    { label: 'Leading icon', description: 'Adds meaning to the label.', props: { leadingIcon: 'arrow-up', children: '12%' } },
    { label: 'Trailing icon', description: 'Direction or link.', props: { trailingIcon: 'arrow-right' } },
    { label: 'Avatar', description: 'A person.', props: { avatar: { name: 'Olivia Rhye' }, children: 'Olivia', color: 'neutral' } },
    { label: 'Removable', description: 'Selected values and filters.', props: { onRemove: () => {}, color: 'neutral' } },
    { label: 'Count', description: 'Numbers; above max shows 99+.', props: { children: 8, variant: 'bold', color: 'information' } },
    { label: 'Count over max', description: 'max defaults to 99.', props: { children: 150, variant: 'bold', color: 'danger' } },
    { label: 'Icon only', description: 'Needs a label for screen readers.', props: { iconOnly: true, leadingIcon: 'plus', label: 'Add' } },
  ] },
  playground: [sel('color', 'Colour', [...BADGE_STATUS, ...BADGE_CATEGORY]), sel('variant', 'Variant', BADGE_VARIANTS), sel('shape', 'Shape', [{ value: 'pill', label: 'Pill' }, { value: 'square', label: 'Square' }]),
    sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]), { kind: 'text', prop: 'children', label: 'Text or count' }, { kind: 'toggle', prop: 'dot', label: 'Dot' },
    { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' }, { kind: 'icon', prop: 'trailingIcon', label: 'Trailing icon' }],
  usage: {
    anatomy: [['Container', 'Pill (full radius) or square (0.375rem), 1px border (0.0938rem outline)'], ['Dot', '0.375rem; 0.5rem on modern'], ['Label', '0.75rem (sm) or 0.875rem medium'], ['Icon', '0.75rem'], ['Remove', 'X button']],
    when: ['Status of a record', 'Counts on tabs, filters and navigation', 'Category labels', 'Removable selected values'],
    whenNot: ['An action: Button', 'A filter that opens a picker: Filter chip'],
    dos: ['StatusBadge for standard statuses', 'bold for counts that need attention', 'square for categories inside tables'],
    donts: ['Category colours for status', 'Badges as buttons', 'Long sentences in a badge'],
    accessibility: ['The text carries the meaning; colour is secondary', 'Counts and icon-only badges take a label', 'The remove button is named "Remove <text>"'],
  },
  conflicts: [{ item: 'Neutral colours', figma: 'Untitled grey (#f9fafb / #eaecf0 / #344054)', product: 'Slate (#f8fafc / #e3e8ef / #364152)', kept: 'Slate (decided)' },
    { item: 'Heights', figma: '1.375 / 1.5 / 1.75rem (18 and 1.25rem line height)', product: 'Lozenge about 1.1875 / 1.3125rem (tighter line height)', kept: 'Figma (decided)' },
    { item: 'Bold fill', figma: 'Not in Figma', product: 'Solid count fill (600)', kept: '600, or 700 where white text is under 4.5:1 (success, warning, blue light, pink, orange)' }],
};

/* ---------------------------------------------------------------- Checkbox */
const checkbox: DocModel = {
  id: 'checkbox', name: 'Checkbox', level: 'atom', component: 'Checkbox', exports: ['Checkbox'], api: ['CheckboxProps'],
  description: 'A checkbox selects independent options or table rows. Checked, unchecked and indeterminate, in sm 1rem and md 1.25rem.',
  mui: 'Checkbox + FormControlLabel', figma: { page: 'Checkboxes', node: '1097:63638' },
  defaults: { 'aria-label': 'Option', size: 'sm' },
  render: p => { const { checked, ...rest } = p as { checked?: string }; return <UI.Checkbox {...P(rest)} checked={checked === 'checked'} indeterminate={checked === 'indeterminate'} onChange={() => {}} />; },
  toProps: ({ checked, ...r }) => ({ ...r, checked: checked === 'checked' || undefined, indeterminate: checked === 'indeterminate' || undefined, onChange: undefined }),
  matrices: [{ id: 'states', title: 'Value × state', rows: { prop: 'checked', label: 'Value', options: [{ value: 'unchecked', label: 'Unchecked', code: 'checked={false}' }, { value: 'checked', label: 'Checked', code: 'checked' }, { value: 'indeterminate', label: 'Indeterminate', description: '"Select all" when only some rows are selected.', code: 'indeterminate' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 1rem', description: 'Default: tables, dense forms.' }, { value: 'md', label: 'md · 1.25rem', description: 'Standalone settings.' }], measure: [{ label: 'Box', prop: 'width', target: '.lds-cbx' }, { label: 'Radius', prop: 'border-radius', target: '.lds-cbx' }], fixed: { checked: 'checked' } },
  configurations: { title: 'With text', items: [
    { label: 'Box only', description: 'In tables; pass aria-label.', props: {} },
    { label: 'Label', description: 'Clicking the label toggles it.', props: { label: 'Include contractors' } },
    { label: 'Label and description', description: 'When the label needs explaining.', props: { label: 'Apply to future hires', description: 'New employees get this automatically.' } },
  ] },
  playground: [sel('checked', 'Value', [{ value: 'unchecked', label: 'Unchecked' }, { value: 'checked', label: 'Checked' }, { value: 'indeterminate', label: 'Indeterminate' }]), sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]),
    { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }, { kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'description', label: 'Description' }],
  usage: { anatomy: [['Box', '1rem (md 1.25rem), 0.25rem radius (md 0.375rem)'], ['Label', '0.875rem medium'], ['Description', 'Optional, subtlest']], when: ['Several independent choices', 'Row selection'], whenNot: ['One choice: Radio group', 'An instant setting: Toggle'], dos: ['Indeterminate on select-all when some rows are selected'], donts: ['A checkbox that saves immediately'], accessibility: ['Unlabelled boxes need aria-label', 'Mixed state uses the native indeterminate property'] },
};

/* ---------------------------------------------------------------- Radio */
const radio: DocModel = {
  id: 'radio', name: 'Radio group', level: 'atom', component: 'RadioGroup', exports: ['RadioGroup'], api: ['RadioGroupProps', 'RadioOption'],
  description: 'A radio group picks exactly one option. sm 1rem or md 1.25rem radios; the card variant gives each option a description.',
  mui: 'RadioGroup + Radio', figma: { page: 'Checkboxes', note: 'Type = Radio' },
  defaults: { size: 'sm', options: [{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }], value: 'a' },
  render: p => { const { selected, ...rest } = p as { selected?: string }; return <UI.RadioGroup {...P(rest)} value={selected === 'unselected' ? 'b' : 'a'} options={[{ value: 'a', label: 'Option' }]} onChange={() => {}} />; },
  toProps: ({ selected, ...r }) => ({ ...r, value: selected === 'unselected' ? '' : 'a', options: [{ value: 'a', label: 'Option' }] }),
  matrices: [{ id: 'states', title: 'Value × state', rows: { prop: 'selected', label: 'Value', options: [{ value: 'unselected', label: 'Unselected', code: 'value=""' }, { value: 'selected', label: 'Selected', code: 'value="a"' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 1rem' }, { value: 'md', label: 'md · 1.25rem' }], measure: [{ label: 'Circle', prop: 'width', target: '.lds-rdo' }], fixed: { selected: 'selected' } },
  configurations: { title: 'Layouts', items: [
    { label: 'Vertical', description: 'Default.', props: { options: [{ value: 'a', label: 'Per hour worked' }, { value: 'b', label: 'Percentage of gross' }], value: 'a', label: 'Calculation method' } },
    { label: 'Horizontal', description: 'Two or three short options.', props: { orientation: 'horizontal', options: [{ value: 'a', label: 'Immediately' }, { value: 'b', label: 'Next pay period' }], value: 'b', label: 'Timing' } },
    { label: 'Cards', description: 'Options that need a description.', props: { variant: 'card', options: [{ value: 'a', label: 'New payroll', description: 'Creates a draft.' }, { value: 'b', label: 'Existing draft', description: 'Adds to it.' }], value: 'a' } },
  ] },
  playground: [sel('selected', 'Value', [{ value: 'selected', label: 'Selected' }, { value: 'unselected', label: 'Unselected' }]), sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }],
  usage: { anatomy: [['Radio', '1rem (md 1.25rem), 0.375rem dot (md 0.5rem)'], ['Legend', 'The question'], ['Card', 'Blue border and tint when selected']], when: ['One choice from two to six'], dos: ['Preselect a safe default'], donts: ['A single radio'], accessibility: ['fieldset and legend', 'Arrow keys move the selection'] },
};

/* ---------------------------------------------------------------- Toggle */
const toggle: DocModel = {
  id: 'toggle', name: 'Toggle', level: 'atom', component: 'Toggle', exports: ['Toggle'], api: ['ToggleProps'],
  description: 'A toggle switches a setting on or off immediately. sm 36×20 (default) or md 44×24.',
  mui: 'Switch', figma: { page: 'Toggles', node: '1102:4631' },
  defaults: { 'aria-label': 'Setting', size: 'sm' },
  render: p => { const { on, ...rest } = p as { on?: string }; return <UI.Toggle {...P(rest)} checked={on === 'on'} onChange={() => {}} />; },
  toProps: ({ on, ...r }) => ({ ...r, checked: on === 'on' || undefined }),
  matrices: [{ id: 'states', title: 'Value × state', rows: { prop: 'on', label: 'Value', options: [{ value: 'off', label: 'Off', code: 'checked={false}' }, { value: 'on', label: 'On', code: 'checked' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 36×20', description: 'Default.' }, { value: 'md', label: 'md · 44×24', description: 'Standalone settings rows.' }], measure: [{ label: 'Track', prop: 'width', target: '.MuiSwitch-root' }, { label: 'Height', prop: 'height', target: '.MuiSwitch-root' }, { label: 'Thumb', prop: 'width', target: '.MuiSwitch-thumb' }], fixed: { on: 'on' } },
  configurations: { title: 'With text', items: [
    { label: 'Switch only', description: 'Pass aria-label.', props: { on: 'on' } },
    { label: 'Label right', description: 'Default.', props: { on: 'on', label: 'Pay holiday premium' } },
    { label: 'Label left, description', description: 'Settings rows: switch pushed to the right.', props: { on: 'on', label: 'Pay holiday premium', description: 'Workers who work on a holiday earn 1.5x.', labelPosition: 'left' } },
  ] },
  playground: [sel('on', 'Value', [{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]), sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }, { kind: 'text', prop: 'label', label: 'Label' }],
  usage: { anatomy: [['Track', 'Blue when on'], ['Thumb', 'White, slides sideways only']], when: ['Settings that apply immediately'], whenNot: ['Choices submitted with a form: Checkbox'], dos: ['The label says what is on'], donts: ['A toggle that needs Save'], accessibility: ['role="switch" with checked state'] },
  conflicts: [{ item: 'Default size', figma: 'sm 36×20 and md 44×24', product: 'Both used (36×20 most common)', kept: 'Figma sizes, sm default' }],
};

/* ---------------------------------------------------------------- Avatar */
const AV_SIZES: Opt[] = [{ value: 'xs', label: 'xs · 24' }, { value: 'sm', label: 'sm · 32' }, { value: 'md', label: 'md · 40' }, { value: 'lg', label: 'lg · 48' }, { value: 'xl', label: 'xl · 56' }, { value: '2xl', label: '2xl · 64' }];
const avatar: DocModel = {
  id: 'avatar', name: 'Avatar', level: 'atom', component: 'Avatar', exports: ['Avatar', 'AvatarGroup', 'initials'], api: ['AvatarProps', 'AvatarGroupProps'],
  description: 'An avatar represents a person: photo, initials on the brand tint, or a placeholder, with an optional status dot.',
  mui: 'Avatar, AvatarGroup', figma: { page: 'Avatars', node: '18:1350' },
  defaults: { name: 'Olivia Rhye', size: 'md' },
  render: p => { const { content: _c, ...rest } = p as { content?: string }; return <UI.Avatar {...P(rest)} />; },
  toProps: ({ content: _c, ...r }) => r,
  matrices: [{ id: 'content', title: 'Content × size', rows: { prop: 'content', label: 'Content', options: [
    { value: 'initials', label: 'Initials', description: 'Default when there is no photo.', props: {}, code: 'name="Olivia Rhye"' },
    { value: 'placeholder', label: 'Placeholder', description: 'Unknown person.', props: { name: undefined }, code: 'no name' },
    { value: 'status', label: 'With status', description: 'Online, away, busy or offline.', props: { status: 'online' }, code: 'status="online"' },
  ] }, cols: { kind: 'prop', prop: 'size', label: 'Size', options: AV_SIZES } }],
  sizes: { prop: 'size', options: AV_SIZES, measure: [{ label: 'Size', prop: 'width' }, { label: 'Text', prop: 'font-size' }] },
  configurations: { title: 'Groups', items: [{ label: 'Avatar group', description: 'Overlapping, +N overflow.', props: {}, render: () => <UI.AvatarGroup names={['Olivia Rhye', 'Phoenix Baker', 'Lana Steiner', 'Demi Wilkinson', 'Candice Wu', 'Natali Craig']} />, code: "<AvatarGroup names={['Olivia Rhye', 'Phoenix Baker', …]} max={4} />" }] },
  playground: [sel('size', 'Size', AV_SIZES), { kind: 'text', prop: 'name', label: 'Name' }, sel('status', 'Status', [{ value: '', label: 'None' }, { value: 'online', label: 'Online' }, { value: 'away', label: 'Away' }, { value: 'busy', label: 'Busy' }, { value: 'offline', label: 'Offline' }])],
  usage: { anatomy: [['Circle', 'xs 24 to 2xl 64'], ['Initials', 'Two letters, brand text on brand tint'], ['Status', 'Bottom-right dot with a white ring']], when: ['People in tables, pickers and panels'], dos: ['xs in dense tables'], donts: ['Avatars for things that are not people'], accessibility: ['The name is the accessible label'] },
  conflicts: [
    { item: 'Fill', figma: 'Grey #f2f4f7 with grey text', product: 'Brand tint #eff4ff with blue text (Push to payroll, Employee selection)', kept: 'Product' },
    { item: 'Sizes', figma: '24 / 32 / 40 / 48 / 56 / 64', product: '24, 28, 34, 36, 42 seen', kept: 'Figma scale' },
  ],
};

/* ---------------------------------------------------------------- Link */
const link: DocModel = {
  id: 'link', name: 'Link', level: 'atom', component: 'Link', exports: ['Link'], api: ['LinkProps'],
  description: 'A link navigates to another page or resource. Default and subtle, with an external variant.',
  mui: 'Link', defaults: { children: 'Link text', href: '#c-link', appearance: 'default' }, childrenProp: 'children',
  render: p => <UI.Link {...P(p)} />,
  matrices: [{ id: 'states', title: 'Appearance × state', rows: { prop: 'appearance', label: 'Appearance', options: [{ value: 'default', label: 'Default', description: 'Links in text and messages.' }, { value: 'subtle', label: 'Subtle', description: 'Names and values in dense tables.' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Variants', items: [{ label: 'External', description: 'Opens a new tab with an icon and a screen-reader hint.', props: { newWindow: true } }] },
  playground: [sel('appearance', 'Appearance', [{ value: 'default', label: 'Default' }, { value: 'subtle', label: 'Subtle' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }, { kind: 'text', prop: 'children', label: 'Text' }, { kind: 'toggle', prop: 'newWindow', label: 'Opens in new tab' }],
  usage: { anatomy: [['Text', '0.875rem medium, link colour, underline on hover']], when: ['Navigation'], whenNot: ['On-page actions: Button hierarchy link-color'], dos: ['Descriptive text'], donts: ['"Click here"'], accessibility: ['New-tab links announce it'] },
};

/* ---------------------------------------------------------------- Tooltip */
const tooltip: DocModel = {
  id: 'tooltip', name: 'Tooltip', level: 'atom', component: 'Tooltip', exports: ['Tooltip'], api: ['TooltipProps'],
  description: 'A tooltip names an icon, explains a term or shows truncated text. Dark, arrowed, never interactive.',
  mui: 'Tooltip', figma: { page: 'Tooltips', node: '1052:485' },
  defaults: { content: 'Tooltip text', placement: 'top', arrow: true, open: true },
  render: p => <span style={{ display: 'inline-block', padding: '3.5rem 4.5rem' }}><UI.Tooltip {...P(p)}><span tabIndex={0} style={{ display: 'inline-flex', color: 'var(--lds-color-icon-subtle)' }}><UI.Icon name="help-circle" size={16} label="Help" /></span></UI.Tooltip></span>,
  matrices: [{ id: 'placement', title: 'Placement × content', rows: { prop: 'placement', label: 'Placement', options: ['top', 'bottom', 'left', 'right'].map(v => ({ value: v, label: v[0].toUpperCase() + v.slice(1) })) },
    cols: { kind: 'prop', prop: 'title', label: 'Content', options: [{ value: '', label: 'Text' }, { value: 'This is a tooltip', label: 'With supporting text', props: { content: 'Tooltips explain a term or name an icon.' } }] } }],
  configurations: { title: 'Arrow', items: [{ label: 'No arrow', description: 'Figma "Arrow = None".', props: { arrow: false } }] },
  playground: [sel('placement', 'Placement', ['top', 'bottom', 'left', 'right', 'top-start', 'top-end', 'bottom-start', 'bottom-end'].map(v => ({ value: v, label: v }))), { kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'content', label: 'Text' }, { kind: 'toggle', prop: 'arrow', label: 'Arrow' }],
  usage: { anatomy: [['Bubble', 'Inverse background, 0.5rem radius, 0.5rem 0.75rem padding, max 21.25rem'], ['Title', 'Optional, semibold'], ['Arrow', 'Optional']], when: ['Name an icon button', 'Explain a term', 'Show truncated text'], dos: ['Every truncation shows a tooltip'], donts: ['Links or buttons inside'], accessibility: ['Shows on hover and focus; Escape hides it'] },
};

/* ---------------------------------------------------------------- Progress, spinner, skeleton */
const progress: DocModel = {
  id: 'progress-bar', name: 'Progress bar', level: 'atom', component: 'ProgressBar', exports: ['ProgressBar'], api: ['ProgressBarProps'],
  description: 'A progress bar shows how far a longer job has got: determinate, indeterminate, in four tones.',
  mui: 'LinearProgress', figma: { page: 'Progress indicators' }, defaults: { value: 60, label: 'Uploading', showValue: true, tone: 'primary' },
  render: p => <div style={{ width: '15rem' }}><UI.ProgressBar {...P(p)} /></div>,
  matrices: [{ id: 'tone', title: 'Tone × value', rows: { prop: 'tone', label: 'Tone', options: [{ value: 'primary', label: 'Primary', description: 'In progress.' }, { value: 'success', label: 'Success', description: 'Completed.' }, { value: 'warning', label: 'Warning' }, { value: 'error', label: 'Error', description: 'Failed.' }] },
    cols: { kind: 'prop', prop: 'value', label: 'Value', options: [{ value: 0, label: '0%' }, { value: 40, label: '40%' }, { value: 100, label: '100%' }] } }],
  configurations: { title: 'Variants', items: [{ label: 'Indeterminate', description: 'When progress is unknown.', props: { value: undefined, showValue: false } }, { label: 'No label', description: 'Inside compact layouts; still named for screen readers.', props: { label: undefined } }] },
  playground: [{ kind: 'number', prop: 'value', label: 'Value', min: 0, max: 100 }, sel('tone', 'Tone', [{ value: 'primary', label: 'Primary' }, { value: 'success', label: 'Success' }, { value: 'warning', label: 'Warning' }, { value: 'error', label: 'Error' }]), { kind: 'text', prop: 'label', label: 'Label' }, { kind: 'toggle', prop: 'showValue', label: 'Show value' }],
  usage: { anatomy: [['Track', '0.5rem, neutral'], ['Bar', 'Tone colour'], ['Label and value', 'Optional']], when: ['Uploads, pushes, generation'], dos: ['Indeterminate when unknown'], donts: ['A fake percentage'], accessibility: ['role="progressbar" with a name'] },
};
const spinner: DocModel = {
  id: 'spinner', name: 'Spinner', level: 'atom', component: 'Spinner', exports: ['Spinner'], api: ['SpinnerProps'],
  description: 'A spinner shows a short wait inside a control or toast. It inherits the text colour.',
  mui: 'CircularProgress', figma: { page: 'Loading indicators' }, defaults: { size: 20, label: 'Loading' },
  render: p => <span style={{ color: 'var(--lds-color-icon-brand)', display: 'inline-flex' }}><UI.Spinner {...P(p)} /></span>,
  matrices: [], sizes: { prop: 'size', options: [{ value: 16, label: '16', description: 'In buttons.' }, { value: 20, label: '20', description: 'Default.' }, { value: 32, label: '32', description: 'Panels.' }], measure: [{ label: 'Size', prop: 'width', target: '.MuiCircularProgress-root' }] },
  playground: [sel('size', 'Size', [{ value: 16, label: '16' }, { value: 20, label: '20' }, { value: 32, label: '32' }]), { kind: 'text', prop: 'label', label: 'Accessible label' }],
  usage: { anatomy: [['Ring', 'currentColor']], when: ['Waits of a few seconds inside a control'], whenNot: ['Page loads: Skeleton'], dos: ['Pair with text for longer waits'], donts: ['Several at once'], accessibility: ['Named for screen readers'] },
};
const skeleton: DocModel = {
  id: 'skeleton', name: 'Skeleton', level: 'atom', component: 'Skeleton', exports: ['Skeleton'], api: ['SkeletonProps'],
  description: 'A skeleton holds the shape of content while it loads.', mui: 'Skeleton', defaults: { shape: 'text', width: '10rem', height: '0.875rem' },
  render: p => <UI.Skeleton {...P(p)} />,
  matrices: [{ id: 'shape', title: 'Shapes', rows: { prop: 'shape', label: 'Shape', options: [{ value: 'text', label: 'Text', description: 'Lines of text; radius 0.375rem.', props: { width: '10rem', height: '0.875rem' } }, { value: 'rect', label: 'Rectangle', description: 'Cards, charts; radius 0.5rem.', props: { width: '10rem', height: '4rem' } }, { value: 'circle', label: 'Circle', description: 'Avatars.', props: { width: '2.5rem', height: '2.5rem' } }] },
    cols: { kind: 'state', states: ['default'] } }],
  playground: [sel('shape', 'Shape', [{ value: 'text', label: 'Text' }, { value: 'rect', label: 'Rectangle' }, { value: 'circle', label: 'Circle' }]), { kind: 'number', prop: 'width', label: 'Width', min: 8, max: 600 }, { kind: 'number', prop: 'height', label: 'Height', min: 8, max: 300 }],
  usage: { anatomy: [['Block', 'Neutral wave']], when: ['Page loads, tab and filter changes'], dos: ['Mirror the final layout'], donts: ['A spinner over a blank page'], accessibility: ['Hidden from assistive tech; the container sets aria-busy'] },
};

/* ---------------------------------------------------------------- Status dot, divider, featured icon */
const statusDot: DocModel = {
  id: 'status-dot', name: 'Status dot', level: 'atom', component: 'StatusDot', exports: ['StatusDot'], api: ['StatusDotProps'],
  description: 'A status dot marks state in dense lists with an 0.5rem dot and a label.', mui: 'Custom', defaults: { tone: 'success', children: 'Active' }, childrenProp: 'children',
  render: p => <UI.StatusDot {...P(p)} />,
  matrices: [{ id: 'tones', title: 'Tones', rows: { prop: 'tone', label: 'Tone', options: ['success', 'warning', 'danger', 'information', 'discovery', 'neutral'].map(t => ({ value: t, label: t[0].toUpperCase() + t.slice(1) })) }, cols: { kind: 'state', states: ['default'] } }],
  playground: [sel('tone', 'Tone', ['success', 'warning', 'danger', 'information', 'discovery', 'neutral'].map(t => ({ value: t, label: t }))), { kind: 'text', prop: 'children', label: 'Label' }],
  usage: { anatomy: [['Dot', '0.5rem'], ['Label', '0.875rem medium']], when: ['State in request lists and timelines'], dos: ['Always with a label'], donts: ['A dot alone'], accessibility: ['The label carries the meaning'] },
};
const divider: DocModel = {
  id: 'divider', name: 'Divider', level: 'atom', component: 'Divider', exports: ['Divider'], api: ['DividerProps'],
  description: 'A divider separates groups of content with a 1px rule.', mui: 'Divider', figma: { page: 'Content dividers' }, defaults: { orientation: 'horizontal', appearance: 'default' },
  render: p => <div style={p.orientation === 'vertical' ? { display: 'flex', height: '2.5rem', gap: '0.75rem', alignItems: 'stretch' } : { width: '12.5rem' }}><UI.Divider {...P(p)} /></div>,
  matrices: [{ id: 'orientation', title: 'Orientation × appearance', rows: { prop: 'orientation', label: 'Orientation', options: [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }] }, cols: { kind: 'prop', prop: 'appearance', label: 'Appearance', options: [{ value: 'default', label: 'Default' }, { value: 'subtle', label: 'Subtle' }] } }],
  playground: [sel('orientation', 'Orientation', [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }]), sel('appearance', 'Appearance', [{ value: 'default', label: 'Default' }, { value: 'subtle', label: 'Subtle' }])],
  usage: { anatomy: [['Rule', '1px']], when: ['Separate groups inside a surface'], dos: ['Prefer space in settings pages'], donts: ['A rule under every row'], accessibility: ['role="separator"'] },
};
const featuredIcon: DocModel = {
  id: 'featured-icon', name: 'Featured icon', level: 'atom', component: 'FeaturedIcon', exports: ['FeaturedIcon'], api: ['FeaturedIconProps'],
  description: 'A featured icon emphasises a status: ring for alerts and toasts, tile for modal headers and empty states.', mui: 'Custom', defaults: { icon: 'info', tone: 'information', variant: 'ring' },
  render: p => <span style={{ padding: '0.75rem', display: 'inline-flex' }}><UI.FeaturedIcon {...P(p)} /></span>,
  matrices: [{ id: 'tones', title: 'Tone × variant', rows: { prop: 'tone', label: 'Tone', options: TONES }, cols: { kind: 'prop', prop: 'variant', label: 'Variant', options: [{ value: 'ring', label: 'Ring' }, { value: 'tile', label: 'Tile' }] } }],
  playground: [sel('tone', 'Tone', TONES), sel('variant', 'Variant', [{ value: 'ring', label: 'Ring' }, { value: 'tile', label: 'Tile' }]), { kind: 'icon', prop: 'icon', label: 'Icon' }],
  usage: { anatomy: [['Ring', '1.25rem glyph with two faint rings'], ['Tile', '2.75rem tinted circle with a halo']], when: ['Inside section messages, toasts, banners, modal headers, empty states'], dos: ['Match the tone to the message'], donts: ['Decoration in body content'], accessibility: ['Decorative; the message text carries meaning'] },
};

export const MODELS: DocModel[] = [button, iconButton, badge, checkbox, radio, toggle, avatar, link, tooltip, progress, spinner, skeleton, statusDot, divider, featuredIcon];
export const modelById = (id: string) => MODELS.find(m => m.id === id);
export { ICON_OPTS };
