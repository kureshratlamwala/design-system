/** list: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W, FILES, PEOPLE } from '../../../../../apps/docs/src/demo/gaps';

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
export default list;
