/** filter-chip: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { FilterChipDemo } from '../../../../../apps/docs/src/demo/navigation';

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
export default filterChip;
