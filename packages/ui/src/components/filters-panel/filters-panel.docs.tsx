/** filters-panel: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, FiltersStage } from '../../../../../apps/docs/src/demo/data';

const filtersPanel: DocModel = {
  id: 'filters-panel', wide: true, name: 'Filters panel', level: 'organism', component: 'FiltersPanel', exports: ['FiltersPanel', 'FilterCategory', 'FilterValue'], api: ['FiltersPanelProps', 'FilterCategory'],
  description: 'Every filter for a list in one side panel: a category rail (search, favourites, all filters; a dot marks categories with values) beside the options of the chosen category. Changes are a draft until Apply all filters. Used where a list has more filters than fit in the filter bar (payroll run, time off, timesheets).',
  mui: 'Drawer (SidePanel) + Checkbox', figma: { page: 'Filters' },
  defaults: { preset: 'one' },
  render: p => <FiltersStage key={String(p.preset)} preset={p.preset === 'none' ? {} : p.preset === 'many' ? { payment: ['dd'], status: ['Pending', 'On hold'], project: ['p101'] } : undefined} />,
  toProps: () => ({ open: '{open}', onClose: '{close}', categories: '{categories}', value: '{filters}', onApply: '{setFilters}', matchLabel: '{d => `${count(d)} of 508 employees match`}' }),
  matrices: [{ id: 'applied', title: 'Applied filters', description: 'The dot beside a category means it has values. The footer count updates as people tick options.', rows: { prop: 'preset', label: 'Applied', options: [
    { value: 'none', label: 'None', description: 'Reset all filters is disabled.' }, { value: 'many', label: 'Three categories', description: 'Payment method, status and project have values.' }] }, cols: { kind: 'state', states: ['default'] } }],
  playground: [sel('preset', 'Applied', [{ value: 'none', label: 'None' }, { value: 'one', label: 'One' }, { value: 'many', label: 'Three categories' }])],
  usage: { anatomy: [['Header', 'Title, close'], ['Category rail', 'Search filters, Favorites, All filters; dot = has values; current category tinted'], ['Options', '"N selected" and Reset, search (more than five options), Select all, checkboxes with descriptions'], ['Footer', 'Reset all filters (left), match count, Cancel, Apply all filters']],
    when: ['A list with more filters than fit in the filter bar', 'Filters people combine across several categories before applying'], whenNot: ['Two or three filters: use FilterBar chips', 'A single choice: use a Select'],
    dos: ['Pin the filters people use most as favourites', 'Show the match count so people see the effect before applying', 'Mirror applied filters as chips in the FilterBar'], donts: ["Don't apply on every tick; the panel is a draft", "Don't put date ranges and amounts here without a matching control"],
    accessibility: ['The rail is a navigation with labelled groups; the current category has aria-current', 'Applied counts are announced with each category', 'The match count is a polite live region'] },
};
export default filtersPanel;
