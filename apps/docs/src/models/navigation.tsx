import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
const toneOpts: Opt[] = ['success', 'warning', 'danger', 'information', 'neutral', 'discovery'].map(t => ({ value: t, label: t[0].toUpperCase() + t.slice(1) }));
const MENU_ITEMS: UI.DropdownItem[] = [
  { id: 'edit', label: 'Edit', icon: 'edit' }, { id: 'dup', label: 'Duplicate', icon: 'copy', shortcut: '⌘D' },
  { id: 'export', label: 'Export CSV', icon: 'download', description: 'Current filters apply' },
  { id: 'del', label: 'Delete', icon: 'trash', destructive: true, divider: true },
];

/* ---------------------------------------------------------------- Filter chip */
const PG_OPTS: UI.FilterOption[] = [{ value: 'weekly', label: 'Weekly field crew' }, { value: 'biweekly', label: 'Biweekly office' }, { value: 'monthly', label: 'Monthly salaried' }, { value: 'seasonal', label: 'Seasonal crew' }];
/** The chip opens its own menu: nothing applies until a choice is made. "count" pre-selects that many values (multiple choice). */
function FilterChipDemo({ applied, count, multiple, ...p }: Props & { applied?: boolean; count?: number; multiple?: boolean }) {
  const n = applied ? Math.max(1, Number(count ?? 1)) : 0; const multi = multiple ?? n > 1;
  const [sel, setSel] = useState<string[]>(PG_OPTS.slice(0, n).map(o => o.value));
  return <UI.FilterChip label="Pay group" {...P(p)} options={PG_OPTS} multiple={multi} selected={sel} onChange={setSel} />;
}
const filterChip: DocModel = {
  id: 'filter-chip', name: 'Filter chip', level: 'molecule', component: 'FilterChip', exports: ['FilterChip', 'FilterChipGroup'], api: ['FilterChipProps', 'FilterChipGroupProps'],
  description: 'A filter in a filter bar: blue "Label" when empty, "Label: value" on a tinted chip with a clear button once applied. It opens the filter’s picker.',
  mui: 'Custom (two buttons)', figma: { page: 'Tags', note: 'Filter tags' },
  defaults: { label: 'Pay group', applied: false },
  render: p => { const { applied, ...r } = p as { applied?: boolean }; return <FilterChipDemo key={String(applied) + String(p.count)} applied={applied} {...r} />; },
  toProps: ({ applied, count, ...r }) => ({ ...r, options: '{payGroups}', multiple: Number(count) > 1 ? true : undefined, selected: '{selected}', onChange: '{setSelected}' }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'applied', label: 'Value', options: [
    { value: false, label: 'Empty', description: 'Blue text and a chevron. Click opens the menu.', code: 'selected={[]}' },
    { value: true, label: 'Applied', description: 'Tinted, value and clear.', code: 'selected={["weekly"]}' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Configurations', description: 'Give the chip its options and it opens its own menu (the same menu as Select). Nothing is applied until a choice is made.', items: [
    { label: 'Single choice', description: 'Picking an option applies it and closes the menu.', props: { applied: false, multiple: false } },
    { label: 'Multiple choice', description: 'Tick options, then Apply. Clear empties the draft.', props: { applied: false, multiple: true } },
    { label: 'Several values', description: 'The count replaces a long list.', props: { applied: true, count: 3 } },
    { label: 'Group with Reset all', description: 'FilterChipGroup shows Reset all while any filter is applied.', props: {}, render: () => <UI.FilterChipGroup hasApplied onResetAll={() => {}}><FilterChipDemo label="Pay group" applied /><FilterChipDemo label="Department" /><FilterChipDemo label="Union" applied count={3} /></UI.FilterChipGroup>,
      code: '<FilterChipGroup hasApplied={applied > 0} onResetAll={reset}>\n  <FilterChip label="Pay group" options={payGroups} selected={pg} onChange={setPg} />\n  <FilterChip label="Union" options={unions} multiple selected={un} onChange={setUn} />\n</FilterChipGroup>' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'toggle', prop: 'applied', label: 'Applied' }, { kind: 'number', prop: 'count', label: 'Count', min: 0, max: 99 }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: {
    anatomy: [['Label', '600 weight, blue'], ['Value', 'After a colon once applied'], ['Count', 'Blue square when more than one value'], ['Clear', 'x, only when applied'], ['Menu', 'Options (checkboxes for multiple), search above 8, Clear and Apply']],
    when: ['Filter bars above tables and lists'], whenNot: ['Choosing a value inside a form: use Select', 'A removable value with no picker: use Tag'],
    dos: ['Keep labels to one or two words', 'Show Reset all when two or more filters can be applied'], donts: ["Don't hide applied filters behind a single Filters button", "Don't put more than about six chips in a row; group the rest under More filters"],
    accessibility: ['The chip and clear are separate buttons with their own names ("Clear Pay group")', 'aria-expanded reflects the open picker'],
  },
  conflicts: [{ item: 'Look', figma: 'Grey outlined tag', product: 'Blue text; tinted chip with value when applied (Employee selection, Push to payroll, Tax Center)', kept: 'Product' }],
};

/* ---------------------------------------------------------------- Tag */
function ToggleTag(p: Props) { const [s, setS] = useState(!!p.selected); return <UI.Tag text="Overtime" {...P(p)} selected={s} onToggle={setS} />; }
const tag: DocModel = {
  id: 'tag', name: 'Tag', level: 'molecule', component: 'Tag', exports: ['Tag', 'TagGroup'], api: ['TagProps', 'TagGroupProps'],
  description: 'A compact value people can remove or switch on and off: chosen employees, keywords, applied values. Tags are not statuses; statuses are Badges.',
  mui: 'Custom (Chip look)', figma: { page: 'Tags', node: '3306:403749' },
  defaults: { text: 'Label', size: 'md', kind: 'removable' },
  render: p => { const { kind, ...r } = p as { kind?: string }; return kind === 'toggle' ? <ToggleTag key={String(p.selected)} {...r} /> : <UI.Tag {...P(r)} onRemove={kind === 'removable' ? () => {} : undefined} />; },
  toProps: ({ kind, c: _c, ...r }) => ({ ...r, onRemove: kind === 'removable' ? '{remove}' : undefined, onToggle: kind === 'toggle' ? '{setSelected}' : undefined }),
  matrices: [
    { id: 'content', title: 'Content × size', description: 'Figma tag contents, at each size.', rows: { prop: 'c', label: 'Content', options: [
      { value: 'text', label: 'Text', code: 'text="Label"' }, { value: 'avatar', label: 'Avatar', description: 'A person.', props: { avatar: { name: 'Olivia Rhye' }, text: 'Olivia Rhye' }, code: 'avatar={{ name }}' },
      { value: 'dot', label: 'Dot', description: 'A status colour.', props: { dot: 'success' }, code: 'dot="success"' }, { value: 'count', label: 'Count', props: { count: 5 }, code: 'count={5}' },
      { value: 'label', label: 'Label: value', description: 'Applied filter values.', props: { label: 'Pay group', text: 'Weekly' }, code: 'label="Pay group"' }] },
      cols: { kind: 'prop', prop: 'size', label: 'Size', options: [{ value: 'sm', label: 'sm · 1.5rem' }, { value: 'md', label: 'md · 1.75rem' }, { value: 'lg', label: 'lg · 2rem' }] } },
    { id: 'kinds', title: 'Kind × state', transpose: true, rows: { prop: 'kind', label: 'Kind', options: [
      { value: 'static', label: 'Static', description: 'Read-only.' }, { value: 'removable', label: 'Removable', description: 'x removes it.', code: 'onRemove' },
      { value: 'toggle', label: 'Toggle', description: 'Checkbox; on and off.', code: 'onToggle' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } },
  ],
  configurations: { title: 'Groups', items: [
    { label: 'Wrapping with Clear all', description: 'TagGroup adds Clear all from two tags.', props: {}, render: () => <div style={{ width: '22rem' }}><UI.TagGroup onClearAll={() => {}}>{['Carpenters', 'Laborers', 'Operators', 'Electricians'].map(t => <UI.Tag key={t} text={t} onRemove={() => {}} />)}</UI.TagGroup></div>, code: '<TagGroup onClearAll={clear}>{tags.map(t => <Tag text={t} onRemove={…} />)}</TagGroup>' },
    { label: 'Single line', description: 'Overflow collapses into "+N" with a tooltip.', props: {}, render: () => <div style={{ width: '16rem' }}><UI.TagGroup singleLine>{['Carpenters', 'Laborers', 'Operators', 'Electricians', 'Painters'].map(t => <UI.Tag key={t} text={t} size="sm" />)}</UI.TagGroup></div>, code: '<TagGroup singleLine>…</TagGroup>' },
  ] },
  playground: [{ kind: 'text', prop: 'text', label: 'Text' }, sel('kind', 'Kind', [{ value: 'removable', label: 'Removable' }, { value: 'toggle', label: 'Toggle' }, { value: 'static', label: 'Static' }]),
    sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]), { kind: 'text', prop: 'label', label: 'Label prefix' },
    sel('dot', 'Dot', [{ value: '', label: 'None' }, ...toneOpts]), { kind: 'toggle', prop: 'selected', label: 'Selected' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }],
  usage: {
    anatomy: [['Leading', 'Avatar, dot or checkbox'], ['Label prefix', 'Grey, optional'], ['Text', '0.875rem medium'], ['Count', 'Optional'], ['Remove', 'x on removable tags']],
    when: ['Chosen people or items in a picker', 'Keywords', 'On/off filters with toggle tags'], whenNot: ['Statuses: use Badge', 'Filters with a picker: use FilterChip'],
    dos: ['Use one size per row', 'Use TagGroup singleLine in table cells'], donts: ["Don't colour tags to show status", "Don't use a tag as a button for an action"],
    accessibility: ['Remove buttons are named "Remove <text>"', 'Toggle tags are buttons with aria-pressed', '"+N" lists the hidden tags in its name and tooltip'],
  },
  conflicts: [{ item: 'Radius', figma: '0.375rem (square tags)', product: 'Full pill (v1)', kept: 'Figma (0.375rem), so tags read differently from pill badges' }],
};

/* ---------------------------------------------------------------- Dropdown menu */
const dropdown: DocModel = {
  id: 'dropdown-menu', name: 'Dropdown menu', level: 'molecule', component: 'DropdownMenu', exports: ['DropdownMenu', 'Popup', 'DropdownItem'], api: ['DropdownMenuProps', 'DropdownItem', 'PopupProps'],
  description: 'Actions behind a button: More, Export, row actions. Items can have an icon, a description, a shortcut, a divider or a destructive style. Popup is the same anchored panel for a small form.',
  mui: 'Menu + MenuItem (Popup: Popover)', figma: { page: 'Dropdowns', node: '5483:267279', note: 'Dropdown' },
  defaults: { trig: 'button', align: 'end' },
  render: p => { const { trig, open, header, ...r } = p as { trig?: string; open?: boolean; header?: boolean };
    return <UI.DropdownMenu key={String(open)} defaultOpen={!!open} items={MENU_ITEMS} header={header ? { title: 'Olivia Rhye', subtitle: 'olivia@lumberfi.com', avatar: { name: 'Olivia Rhye' } } : undefined} {...P(r)}
      trigger={t => trig === 'icon' ? <UI.IconButton {...t} icon="more-vertical" label="Actions" hierarchy="secondary-gray" /> : <UI.Button {...t} hierarchy="secondary-gray" trailingIcon="chevron-down">Actions</UI.Button>} />; },
  toProps: ({ trig, open: _o, header, ...r }) => ({ ...r, items: '{items}', header: header ? '{{ title, subtitle, avatar }}' : undefined, trigger: trig === 'icon' ? '{t => <IconButton {...t} icon="more-vertical" label="Actions" />}' : '{t => <Button {...t} trailingIcon="chevron-down">Actions</Button>}' }),
  matrices: [{ id: 'triggers', title: 'Triggers', rows: { prop: 'trig', label: 'Trigger', options: [
    { value: 'button', label: 'Button', description: 'Labelled menus: Actions, Export.' }, { value: 'icon', label: 'Icon button', description: 'Row and card actions (⋮).' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Menu contents', description: 'Open the menus in the playground to see each.', items: [
    { label: 'Items', description: 'Icon, label, optional description and shortcut; a divider before destructive items.', props: {}, render: () => <code className="ds-mono ds-small">{'{ id, label, icon, description, shortcut, destructive, divider, disabled, onSelect }'}</code>, code: 'items={[{ id: "edit", label: "Edit", icon: "edit" }, { id: "del", label: "Delete", destructive: true, divider: true }]}' },
    { label: 'Header', description: 'Figma "Dropdown list header": the account menu.', props: { header: true } },
    { label: 'Popup', description: 'A small form anchored to a button (filters, quick edits).', props: {}, render: () => <UI.Popup title="Hours" trigger={t => <UI.Button {...t} hierarchy="secondary-gray">Edit hours</UI.Button>}>{close => <div style={{ display: 'grid', gap: '0.75rem' }}><UI.TextField label="Regular" defaultValue="8" suffix="hrs" format="number" /><UI.Button size="sm" onClick={close}>Apply</UI.Button></div>}</UI.Popup>,
      code: '<Popup title="Hours" trigger={t => <Button {...t}>Edit hours</Button>}>{close => …}</Popup>' },
  ] },
  playground: [sel('trig', 'Trigger', [{ value: 'button', label: 'Button' }, { value: 'icon', label: 'Icon button' }]), sel('align', 'Align', [{ value: 'end', label: 'End' }, { value: 'start', label: 'Start' }]),
    { kind: 'toggle', prop: 'header', label: 'Header' }, { kind: 'toggle', prop: 'open', label: 'Open' }],
  usage: {
    anatomy: [['Trigger', 'Button or IconButton'], ['Menu', '12.5rem min, overlay shadow'], ['Item', 'Icon, label, description, shortcut'], ['Divider', 'Before destructive items'], ['Header', 'Optional account block']],
    when: ['Three or more related actions', 'Row actions in tables'], whenNot: ['Choosing a value: use Select', 'One or two actions: show buttons'],
    dos: ['Put destructive items last, after a divider', 'Use verbs: Edit, Duplicate, Export'], donts: ["Don't nest menus", "Don't hide the page's main action in a menu"],
    accessibility: ['The trigger gets aria-haspopup="menu" and aria-expanded', 'Arrow keys move, Enter picks, Escape closes and returns focus'],
  },
  conflicts: [{ item: 'Item text', figma: '0.875rem medium, 0.5rem 0.625rem padding', product: '0.875rem medium, 0.625rem 0.75rem padding, 0.375rem radius', kept: 'Product' }],
};

/* ---------------------------------------------------------------- Split button */
const split: DocModel = {
  id: 'split-button', name: 'Split button', level: 'molecule', component: 'SplitButton', exports: ['SplitButton'], api: ['SplitButtonProps'],
  description: 'One main action with related actions behind the arrow: Approve / Approve and lock, Push / Push selected.',
  mui: 'ButtonGroup + Button + Menu', figma: { page: 'Button groups' },
  defaults: { label: 'Approve', hierarchy: 'primary', size: 'md' },
  render: p => <UI.SplitButton items={[{ id: 'lock', label: 'Approve and lock' }, { id: 'reject', label: 'Reject', destructive: true }]} {...P(p)} />,
  toProps: r => ({ ...r, items: '{items}' }),
  matrices: [{ id: 'states', title: 'Hierarchy × state', rows: { prop: 'hierarchy', label: 'Hierarchy', options: [
    { value: 'primary', label: 'Primary', description: 'The page’s main action.' }, { value: 'secondary-gray', label: 'Secondary gray', description: 'Everywhere else, and in table rows.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'pressed', 'focus', 'disabled'] } }],
  sizes: { prop: 'size', options: [{ value: 'xs', label: 'xs · 2rem', description: 'Table rows.' }, { value: 'sm', label: 'sm · 2.25rem', description: 'Toolbars.' }, { value: 'md', label: 'md · 2.5rem', description: 'Default.' }],
    measure: [{ label: 'Height', prop: 'height', target: '.MuiButton-root' }, { label: 'Arrow width', prop: 'width', target: '.MuiButtonGroup-lastButton' }] },
  configurations: { title: 'Configurations', items: [
    { label: 'Leading icon', description: 'Same icon rules as Button.', props: { leadingIcon: 'check' } },
    { label: 'Full width', description: 'Fixed-width table columns.', props: { fullWidth: true }, render: () => <div style={{ width: '15rem' }}><UI.SplitButton fullWidth label="Approve" size="xs" hierarchy="secondary-gray" items={[{ id: 'a', label: 'Approve and lock' }]} /></div>, code: '<SplitButton fullWidth size="xs" … />' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, sel('hierarchy', 'Hierarchy', [{ value: 'primary', label: 'Primary' }, { value: 'secondary-gray', label: 'Secondary gray' }]),
    sel('size', 'Size', [{ value: 'xs', label: 'xs' }, { value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'pressed', 'focus', 'disabled'] }, { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' }],
  usage: {
    anatomy: [['Main button', 'The action that runs on click'], ['Divider', '1px'], ['Arrow', 'Opens related actions']],
    when: ['A main action with close variants'], whenNot: ['Unrelated actions: use DropdownMenu'],
    dos: ['Make the main action the most common one'], donts: ["Don't put the only safe option behind the arrow"],
    accessibility: ['The arrow is a separate button named "More actions"', 'The menu follows DropdownMenu keyboard rules'],
  },
};

/* ---------------------------------------------------------------- Tabs */
const TAB_ITEMS: UI.TabItem[] = [{ id: 'all', label: 'All', count: 24 }, { id: 'pending', label: 'Pending', count: 3 }, { id: 'approved', label: 'Approved' }, { id: 'archived', label: 'Archived', disabled: true }];
const tabs: DocModel = {
  id: 'tabs', name: 'Tabs', level: 'molecule', component: 'Tabs', exports: ['Tabs', 'TabPanel', 'TabItem'], api: ['TabsProps', 'TabItem', 'TabPanelProps'],
  description: 'Switch between views of the same page. Four Figma types, two sizes, horizontal or vertical, with optional counts and icons.',
  mui: 'Tabs + Tab', figma: { page: 'Tabs', node: '43:0' },
  defaults: { type: 'underline', size: 'sm', label: 'Requests' },
  render: p => <div style={{ width: p.orientation === 'vertical' ? '12rem' : 'fit-content', maxWidth: '100%' }}><UI.Tabs items={TAB_ITEMS} {...P(p)} /></div>,
  toProps: r => ({ ...r, items: '{items}' }),
  matrices: [{ id: 'types', title: 'Type × state', description: 'Hover and focus are shown on the first unselected tab.', rows: { prop: 'type', label: 'Type', options: [
    { value: 'underline', label: 'Underline', description: 'Tabs in cards, modals and panels.' }, { value: 'underline-filled', label: 'Underline filled', description: 'The page-level tab bar: tinted active tab, thicker line.' },
    { value: 'button-brand', label: 'Button brand', description: 'Compact tabs inside a section.' }, { value: 'button-gray', label: 'Button gray', description: 'Quieter compact tabs.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm', description: '0.875rem text.' }, { value: 'md', label: 'md', description: '1rem text: page-level tab bars.' }],
    measure: [{ label: 'Height', prop: 'height', target: '.MuiTab-root' }, { label: 'Text', prop: 'font-size', target: '.MuiTab-root' }] },
  configurations: { title: 'Configurations', items: [
    { label: 'Vertical', description: 'Settings sections and side panels.', props: { orientation: 'vertical' } },
    { label: 'Vertical, button gray', description: 'Quieter side lists.', props: { orientation: 'vertical', type: 'button-gray' } },
    { label: 'With icons', description: 'Icons before labels.', props: {}, render: () => <UI.Tabs label="Views" items={[{ id: 'l', label: 'List', icon: 'menu' }, { id: 'c', label: 'Calendar', icon: 'calendar' }]} />, code: 'items={[{ id: "l", label: "List", icon: "menu" }, …]}' },
  ] },
  playground: [sel('type', 'Type', [{ value: 'underline', label: 'Underline' }, { value: 'underline-filled', label: 'Underline filled' }, { value: 'button-brand', label: 'Button brand' }, { value: 'button-gray', label: 'Button gray' }]),
    sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), sel('orientation', 'Orientation', [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: {
    anatomy: [['Tab', 'Label, optional icon and count'], ['Indicator', 'Underline types only'], ['Panel', 'TabPanel, linked by id']],
    when: ['Two to seven views of the same object'], whenNot: ['Filtering one list: use SegmentedControl', 'Steps in order: use Stepper'],
    dos: ['Use underline-filled once per page, at the top', 'Show counts that help people choose'], donts: ["Don't wrap tabs onto two lines", "Don't use tabs for actions"],
    accessibility: ['role="tablist" with aria-selected; arrow keys move between tabs', 'Each tab controls a TabPanel (aria-controls / aria-labelledby)'],
  },
  conflicts: [{ item: 'Active colour', figma: 'Brand 700 text and underline', product: 'Brand #2970ff text, 0.125rem underline (0.1875rem page-level)', kept: 'Product' },
    { item: 'Tab bar border', figma: 'Grey line under the bar', product: 'Same (#e3e8ef)', kept: 'Both' }],
};

/* ---------------------------------------------------------------- Segmented control */
const SEGS: UI.SegmentItem[] = [{ value: 'all', label: 'All', count: 24 }, { value: 'blockers', label: 'Blockers', count: 2 }, { value: 'warnings', label: 'Warnings' }];
const segmented: DocModel = {
  id: 'segmented-control', name: 'Segmented control', level: 'molecule', component: 'SegmentedControl', exports: ['SegmentedControl', 'SegmentItem'], api: ['SegmentedControlProps', 'SegmentItem'],
  description: 'Pick one view or filter from two to five options. Three looks from the product: neutral, bordered (Figma button group) and dark.',
  mui: 'ToggleButtonGroup (exclusive)', figma: { page: 'Button groups', node: '16:399' },
  defaults: { variant: 'neutral', size: 'sm', label: 'Show' },
  render: p => <UI.SegmentedControl items={SEGS} {...P(p)} />,
  toProps: r => ({ ...r, items: '{items}' }),
  matrices: [{ id: 'variants', title: 'Variant × state', description: 'Hover and focus on the first unselected segment.', rows: { prop: 'variant', label: 'Variant', options: [
    { value: 'neutral', label: 'Neutral', description: 'Sub-views inside a tab.' }, { value: 'bordered', label: 'Bordered', description: 'Toolbars: date ranges, view switches.' },
    { value: 'dark', label: 'Dark', description: 'Onboarding and payment-method steps.' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 2.25rem' }, { value: 'md', label: 'md · 2.5rem' }], measure: [{ label: 'Height', prop: 'height', target: '.MuiToggleButtonGroup-root' }] },
  configurations: { title: 'Content', items: [
    { label: 'Icons', description: 'Icon before text.', props: {}, render: () => <UI.SegmentedControl label="View" variant="bordered" items={[{ value: 'l', label: 'List', icon: 'menu' }, { value: 'g', label: 'Grid', icon: 'grid' }]} />, code: 'items={[{ value: "l", label: "List", icon: "menu" }, …]}' },
    { label: 'Icon only', description: 'Label becomes the accessible name.', props: {}, render: () => <UI.SegmentedControl label="View" variant="bordered" items={[{ value: 'l', label: 'List', icon: 'menu', iconOnly: true }, { value: 'g', label: 'Grid', icon: 'grid', iconOnly: true }]} />, code: '{ value, label: "List", icon: "menu", iconOnly: true }' },
    { label: 'Dots', description: 'Figma "Dot leading".', props: {}, render: () => <UI.SegmentedControl label="Status" variant="bordered" items={[{ value: 'a', label: 'Active', dot: 'success' }, { value: 'p', label: 'Pending', dot: 'warning' }]} />, code: '{ value, label, dot: "success" }' },
    { label: 'Full width', description: 'Dark steps fill the row.', props: {}, render: () => <div style={{ width: '28rem' }}><UI.SegmentedControl fullWidth label="Section" variant="dark" items={[{ value: 'p', label: 'Personal info' }, { value: 'm', label: 'Payment method' }, { value: 't', label: 'Tax withholding' }]} /></div>, code: '<SegmentedControl fullWidth variant="dark" … />' },
  ] },
  playground: [sel('variant', 'Variant', [{ value: 'neutral', label: 'Neutral' }, { value: 'bordered', label: 'Bordered' }, { value: 'dark', label: 'Dark' }]), sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]),
    { kind: 'toggle', prop: 'fullWidth', label: 'Full width' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: {
    anatomy: [['Track', 'Grey (neutral), border (bordered) or white (dark)'], ['Segment', 'Label, optional icon, dot or count'], ['Active', 'White, tinted or dark']],
    when: ['Switching a view or filter in place'], whenNot: ['Navigating between pages or panels: use Tabs', 'More than five options: use Select'],
    dos: ['Keep labels short and parallel'], donts: ["Don't mix variants on one page"],
    accessibility: ['Toggle buttons with aria-pressed inside a named group', 'Icon-only segments are named by label'],
  },
  conflicts: [{ item: 'Variants', figma: 'Bordered button group only', product: 'Neutral, bordered and dark all appear in 2+ prototypes', kept: 'All three' }],
};

/* ---------------------------------------------------------------- Breadcrumbs */
const CRUMBS: UI.Crumb[] = [{ label: 'Settings', icon: 'home', iconOnly: true }, { label: 'Union' }, { label: 'CAKCA Work' }, { label: 'New benefit' }];
const crumbs: DocModel = {
  id: 'breadcrumbs', name: 'Breadcrumbs', level: 'molecule', component: 'Breadcrumbs', exports: ['Breadcrumbs', 'Crumb'], api: ['BreadcrumbsProps', 'Crumb'],
  description: 'Where this page sits in nested settings. The last crumb is the current page; long trails collapse in the middle.',
  mui: 'Breadcrumbs', figma: { page: 'Breadcrumbs', node: '43:3087' },
  defaults: { separator: 'chevron' },
  render: p => <UI.Breadcrumbs items={CRUMBS} {...P(p)} />,
  toProps: r => ({ ...r, items: '{crumbs}' }),
  matrices: [{ id: 'states', title: 'Separator × state', description: 'Hover and focus on the first crumb.', rows: { prop: 'separator', label: 'Separator', options: [{ value: 'chevron', label: 'Chevron', description: 'Default.' }, { value: 'slash', label: 'Slash', description: 'Figma alternative.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Collapsed', description: 'More than maxItems: the middle becomes "…" (click to expand).', props: {}, render: () => <UI.Breadcrumbs maxItems={3} items={[{ label: 'Settings' }, { label: 'Payroll' }, { label: 'Union' }, { label: 'CAKCA Work' }, { label: 'New benefit' }]} />, code: '<Breadcrumbs maxItems={3} items={…} />' },
    { label: 'Text only', description: 'No home icon.', props: {}, render: () => <UI.Breadcrumbs items={[{ label: 'Reports' }, { label: 'General ledger' }]} />, code: '<Breadcrumbs items={[{ label: "Reports" }, { label: "General ledger" }]} />' },
  ] },
  playground: [sel('separator', 'Separator', [{ value: 'chevron', label: 'Chevron' }, { value: 'slash', label: 'Slash' }]), { kind: 'number', prop: 'maxItems', label: 'Max items', min: 2, max: 8 }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: {
    anatomy: [['Crumb', 'Link or button, 0.875rem semibold grey'], ['Separator', 'Chevron or slash'], ['Current', 'Blue, aria-current="page"']],
    when: ['Pages three or more levels deep'], whenNot: ['Top-level pages', 'Steps: use Stepper'],
    dos: ['Use page titles as crumb labels'], donts: ["Don't make the current page a link"],
    accessibility: ['nav aria-label="Breadcrumb" with an ordered list', 'The current page has aria-current="page"'],
  },
};

/* ---------------------------------------------------------------- Pagination */
function PagerDemo(p: Props) { const [pg, setPg] = useState(Number(p.page) || 3); const [ps, setPs] = useState(25);
  return <div style={{ width: p.narrow ? '22rem' : '48rem', border: '1px solid var(--lds-color-border)', borderRadius: 'var(--lds-radius-large)', background: 'var(--lds-elevation-surface)' }}>
    <UI.Pagination page={pg} pageSize={ps} total={312} noun="employees" onPageChange={setPg} onPageSizeChange={setPs} variant={(p.variant as 'full') || 'full'} /></div>; }
const pagination: DocModel = {
  id: 'pagination', name: 'Pagination', level: 'molecule', component: 'Pagination', exports: ['Pagination'], api: ['PaginationProps'],
  description: 'Move through pages of a table or list: the range, rows per page and page numbers. Below 36rem wide it collapses to "Page 3 of 13".',
  mui: 'Pagination + PaginationItem', figma: { page: 'Pagination', node: '225:7288' },
  defaults: { variant: 'full' },
  render: p => <PagerDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ narrow: _n, ...r }) => ({ ...r, page: '{page}', pageSize: '{pageSize}', total: '{312}', onPageChange: '{setPage}', onPageSizeChange: r.variant === 'minimal' ? undefined : '{setPageSize}' }),
  matrices: [{ id: 'variants', title: 'Variants', rows: { prop: 'variant', label: 'Variant', options: [
    { value: 'full', label: 'Full', description: 'Tables: range, rows per page, numbers.' }, { value: 'minimal', label: 'Minimal', description: 'Cards and narrow panels: arrows and "Page 3 of 13".' }] },
    cols: { kind: 'prop', prop: 'narrow', label: 'Width', options: [{ value: false, label: '48rem' }, { value: true, label: '22rem (collapsed)' }] } }],
  playground: [sel('variant', 'Variant', [{ value: 'full', label: 'Full' }, { value: 'minimal', label: 'Minimal' }]), { kind: 'toggle', prop: 'narrow', label: 'Narrow container' }],
  usage: {
    anatomy: [['Range', '"1–25 of 312 employees"'], ['Rows per page', 'Select, 10/25/50/100'], ['Pages', 'Previous, numbers with …, Next'], ['Status', '"Page 3 of 13" when narrow']],
    when: ['Tables and lists over one page'], whenNot: ['Infinite feeds', 'Short lists: show everything'],
    dos: ['Keep pagination at the bottom of the table card'], donts: ["Don't reset the page when people sort"],
    accessibility: ['nav aria-label="Pagination"; the current page has aria-current', 'Buttons are named "Page 4", "Next page"'],
  },
  conflicts: [{ item: 'Previous/Next', figma: 'Text buttons with arrows', product: 'Arrow icon buttons', kept: 'Figma (arrow + text) at full width; icons only when minimal' }],
};

/* ---------------------------------------------------------------- Stepper */
const STEPS: UI.StepItem[] = [{ id: 'd', label: 'Details', description: 'Name and pay group' }, { id: 'r', label: 'Rates', description: 'Earnings and deductions' }, { id: 'v', label: 'Review', description: 'Check and save' }];
function StepperDemo(p: Props) { const [c, setC] = useState(Number(p.current ?? 1)); return <div style={{ width: p.orientation === 'vertical' ? '18rem' : '32rem' }}><UI.Stepper steps={p.desc ? STEPS : STEPS.map(({ description: _d, ...s }) => s)} current={c} onStepClick={p.clickable ? setC : undefined} {...P({ orientation: p.orientation, stretch: p.stretch })} /></div>; }
const stepper: DocModel = {
  id: 'stepper', name: 'Stepper', level: 'molecule', component: 'Stepper', exports: ['Stepper', 'StepItem'], api: ['StepperProps', 'StepItem'],
  description: 'Where people are in a multi-step task. Numbers turn into checks; done steps can be revisited. Horizontal for wizard headers, vertical for side panels.',
  mui: 'Stepper + Step + StepLabel', figma: { page: 'Progress steps', node: '53:1288' },
  defaults: { current: 1, orientation: 'horizontal' },
  render: p => <StepperDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ desc: _d, clickable, ...r }) => ({ ...r, steps: '{steps}', onStepClick: clickable ? '{goTo}' : undefined }),
  matrices: [{ id: 'progress', title: 'Progress', rows: { prop: 'current', label: 'Current step', options: [
    { value: 0, label: 'First', description: 'Nothing done yet.' }, { value: 1, label: 'Middle', description: 'Done steps show a check.' }, { value: 3, label: 'Finished', description: 'All done.' }] },
    cols: { kind: 'prop', prop: 'orientation', label: 'Orientation', options: [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical', props: { desc: true } }] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Supporting text', description: 'Figma "text + supporting text".', props: { desc: true } },
    { label: 'Stretch', description: 'Connectors fill the row (wizard headers).', props: { stretch: true } },
    { label: 'Clickable', description: 'Go back to done steps.', props: { clickable: true, current: 2 } },
  ] },
  playground: [sel('orientation', 'Orientation', [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }]), { kind: 'number', prop: 'current', label: 'Current step', min: 0, max: 3 },
    { kind: 'toggle', prop: 'desc', label: 'Supporting text' }, { kind: 'toggle', prop: 'stretch', label: 'Stretch' }, { kind: 'toggle', prop: 'clickable', label: 'Clickable' }],
  usage: {
    anatomy: [['Dot', '1.5rem; number, current ring, or check'], ['Label', '1rem medium; grey until reached'], ['Supporting text', 'Optional'], ['Connector', '3rem, or stretched']],
    when: ['Tasks of three to six steps that must happen in order'], whenNot: ['Views people move between freely: use Tabs'],
    dos: ['Name steps by what people do there'], donts: ["Don't let people skip ahead past required steps"],
    accessibility: ['The current step has aria-current="step"; done steps announce "(done)"', 'Clickable done steps are buttons'],
  },
  conflicts: [{ item: 'Step icon', figma: 'Featured-icon circles with icons', product: 'Numbered 1.5rem dots, checks when done', kept: 'Product' }],
};

export const NAV_MODELS: DocModel[] = [filterChip, tag, dropdown, split, tabs, segmented, crumbs, pagination, stepper];
