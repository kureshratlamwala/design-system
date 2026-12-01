/** employee-picker: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { ONE, PickerDemo } from '../../../../../apps/docs/src/demo/specialised';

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
export default employeePicker;
