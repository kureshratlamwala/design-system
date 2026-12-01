/** record-pager: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { PagerDemo } from '../../../../../apps/docs/src/demo/feedback';

const recordPager: DocModel = {
  id: 'record-pager', name: 'Record pager', level: 'molecule', component: 'RecordPager', exports: ['RecordPager'], api: ['RecordPagerProps'],
  description: 'Previous and next arrows with "3 of 12", for stepping through records inside a side panel without closing it.',
  mui: 'IconButton × 2', defaults: {}, render: () => <PagerDemo />, toProps: () => ({ index: '{index}', total: '{12}', noun: 'employee', onPrevious: '{prev}', onNext: '{next}' }),
  matrices: [{ id: 'states', title: 'Positions', rows: { prop: 'pos', label: 'Position', options: [{ value: 'mid', label: 'Middle', description: 'Both arrows enabled.' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Edges', items: [{ label: 'First record', description: 'Previous is disabled.', props: {}, render: () => <UI.RecordPager index={1} total={12} onPrevious={() => {}} onNext={() => {}} />, code: '<RecordPager index={1} total={12} … />' }, { label: 'Last record', description: 'Next is disabled.', props: {}, render: () => <UI.RecordPager index={12} total={12} onPrevious={() => {}} onNext={() => {}} />, code: '<RecordPager index={12} total={12} … />' }] },
  playground: [],
  usage: { anatomy: [['Arrows', 'Up and down chevrons'], ['Counter', '"3 of 12"']], when: ['Side panels opened from a table row'], dos: ['Keep the panel’s tab when moving to the next record'], donts: ["Don't use it for page navigation; use Pagination"], accessibility: ['Buttons are named "Previous employee" / "Next employee"; the group announces "Employee 3 of 12"'] },
};
export default recordPager;
