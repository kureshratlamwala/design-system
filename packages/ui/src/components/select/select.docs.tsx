/** select: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel, Props } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W, FIELD_SIZES, FIELD_STATES, FIELD_MEASURE, FIELD_CONFLICTS, PEOPLE, SAMPLE, STATUSES, OPTION_SETS } from '../../../../../apps/docs/src/demo/fields';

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
export default select;
