/** filter-bar: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { FilterDemo } from '../../../../../apps/docs/src/demo/shell';

const filterBar: DocModel = {
  id: 'filter-bar', wide: true, name: 'Filter bar', level: 'organism', component: 'FilterBar', exports: ['FilterBar'], api: ['FilterBarProps'],
  description: 'Search, filter chips with Reset all, and actions above a table or list. Can collapse behind a "Filters · N" toggle.',
  mui: 'Custom (SearchField + FilterChipGroup)', defaults: {},
  render: p => <FilterDemo key={JSON.stringify(p)} {...p} />,
  configurations: { title: 'Configurations', items: [{ label: 'More filters', description: 'onMoreFilters: a link after the chips opens the FiltersPanel with every category (timesheets, payroll run).', props: { more: true } }] },
  toProps: ({ more, ...r }) => ({ ...r, onMoreFilters: more ? '{() => setPanelOpen(true)}' : undefined, search: '{{ value, onChange, placeholder: "Search employees" }}', appliedCount: '{1}', onResetAll: '{reset}', actions: '{<Button>Export</Button>}', children: undefined }),
  matrices: [{ id: 'modes', title: 'Modes', rows: { prop: 'collapsible', label: 'Mode', options: [{ value: false, label: 'Open', description: 'Chips always visible (default).' }, { value: true, label: 'Collapsible', description: 'Chips behind "Filters · N" (product option 2).', props: { defaultExpanded: false } }] }, cols: { kind: 'state', states: ['default'] } }],
  playground: [{ kind: 'toggle', prop: 'collapsible', label: 'Collapsible' }, { kind: 'toggle', prop: 'defaultExpanded', label: 'Start expanded' }, { kind: 'toggle', prop: 'more', label: 'More filters' }],
  usage: { anatomy: [['Search', '20rem'], ['Filters toggle', 'Funnel icon and applied count; blue once filters apply'], ['Chips', 'FilterChips with options: each opens its menu first, then applies the choice'], ['Actions', 'Right']], when: ['Above tables and lists that people narrow down'],
    dos: ['Order chips by how often they are used'], donts: ["Don't put more than six chips; group the rest"], accessibility: ['role="search"; the toggle has aria-expanded'] },
};
export default filterBar;
