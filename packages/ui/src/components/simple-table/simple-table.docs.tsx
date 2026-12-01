/** simple-table: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, ONE, W, EarnRow, EARN } from '../../../../../apps/docs/src/demo/gaps';

const simpleTable: DocModel = {
  id: 'simple-table', name: 'Simple table', level: 'molecule', component: 'SimpleTable', exports: ['SimpleTable', 'SimpleColumn'], api: ['SimpleTableProps', 'SimpleColumn'],
  description: 'A short static table inside a modal, panel or card: breakdowns and summaries, with an optional totals row. No sorting or paging; for real data use DataTable.',
  mui: 'Table', defaults: { size: 'md' },
  render: p => W('34rem', <UI.SimpleTable<EarnRow> {...P(p)} label="Earnings breakdown" rows={EARN} columns={[{ key: 'type', header: 'Earning' }, { key: 'hours', header: 'Hours', type: 'hours', total: true }, { key: 'rate', header: 'Rate', type: 'currency' }, { key: 'amount', header: 'Amount', type: 'currency', total: true }]} />),
  toProps: r => ({ ...r, label: 'Earnings breakdown', rows: '{earnings}', columns: '{columns}' }),
  matrices: [{ id: 'size', title: 'Size', rows: { prop: 'size', label: 'Size', options: [{ value: 'md', label: 'md', description: 'Panels and cards.' }, { value: 'sm', label: 'sm', description: 'Modals and dense summaries.' }] }, cols: ONE }],
  playground: [sel('size', 'Size', [{ value: 'md', label: 'md' }, { value: 'sm', label: 'sm' }])],
  usage: { anatomy: [['Header', 'Grey, 0.875rem/600'], ['Rows', 'Numbers right-aligned, tabular'], ['Totals', 'Grey, semibold']], when: ['Up to ~15 rows of fixed data'], whenNot: ['Sorting, filtering, selection: use DataTable'], dos: ['Total money and hours'], donts: ["Don't put inputs in cells"], accessibility: ['A real table with a caption and column headers'] },
};
export default simpleTable;
