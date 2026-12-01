/** period-navigator: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, PeriodDemo } from '../../../../../apps/docs/src/demo/specialised';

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
export default periodNavigator;
