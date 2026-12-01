/** table-toolbar: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, ToolbarDemo } from '../../../../../apps/docs/src/demo/shell';

const tableToolbar: DocModel = {
  id: 'table-toolbar', wide: true, name: 'Table toolbar and bulk bar', level: 'organism', component: 'TableToolbar', exports: ['TableToolbar', 'BulkActionBar'], api: ['TableToolbarProps', 'BulkActionBarProps'],
  description: 'The row above a table: title, search and view switches, and table actions. While rows are selected it turns into the bulk action bar.',
  mui: 'Custom (role=toolbar)', defaults: { sel: 0 },
  render: p => <ToolbarDemo key={String(p.sel)} {...p} />,
  toProps: ({ sel, ...r }) => ({ ...r, title: 'Employees', start: '{<SearchField … />}', end: '{…}', selectedCount: Number(sel) ? '{selected.length}' : undefined, onClearSelection: '{clear}', bulkActions: '{<Button>Approve</Button>}' }),
  matrices: [{ id: 'modes', title: 'Modes', rows: { prop: 'sel', label: 'Selection', options: [{ value: 0, label: 'No selection', description: 'Title, search, view and actions.' }, { value: 3, label: '3 selected', description: 'Bulk bar: count, Clear, bulk actions.' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Floating bulk bar', items: [{ label: 'Floating', description: 'For long pages where the toolbar scrolls away: dark bar fixed at the bottom.', props: {}, render: () => <div style={{ position: 'relative', height: '4rem', width: '30rem' }}><div style={{ position: 'absolute', inset: 0, transform: 'translateZ(0)' }}><UI.BulkActionBar floating count={3} noun="employees" onClear={() => {}} actions={<UI.Button size="sm">Approve</UI.Button>} /></div></div>, code: '<BulkActionBar floating count={3} onClear={clear} actions={…} />' }] },
  playground: [sel('sel', 'Selected rows', [{ value: 0, label: '0' }, { value: 3, label: '3' }])],
  usage: { anatomy: [['Title', 'Optional'], ['Start', 'Search, segmented control'], ['End', 'Export, settings'], ['Bulk bar', 'Count, Clear, actions']], when: ['Every data table card'],
    dos: ['Keep bulk actions to the ones that apply to every selected row'], donts: ["Don't hide Clear"], accessibility: ['role="toolbar"; the bulk bar announces the count politely'] },
};
export default tableToolbar;
