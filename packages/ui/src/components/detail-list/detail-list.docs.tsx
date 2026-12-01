/** detail-list: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W, ITEMS } from '../../../../../apps/docs/src/demo/feedback';

const detailList: DocModel = {
  id: 'detail-list', name: 'Detail list', level: 'molecule', component: 'DetailList', exports: ['DetailList', 'DetailItem'], api: ['DetailListProps', 'DetailItem'],
  description: 'Label and value pairs: rows in side panels and review steps, a strip of key figures, or a stacked grid in cards.',
  mui: 'Custom (<dl>)', defaults: { variant: 'table' },
  render: p => W(<UI.DetailList items={p.variant === 'strip' ? [{ label: 'Employees', value: '312' }, { label: 'Hours', value: '12,480.5' }, { label: 'Gross pay', value: '$248,310.50' }] : ITEMS} {...P(p)} />, p.variant === 'stacked' ? 30 : 36),
  toProps: r => ({ ...r, items: '{items}' }),
  matrices: [{ id: 'variants', title: 'Variants', rows: { prop: 'variant', label: 'Variant', options: [
    { value: 'table', label: 'Table', description: 'Side panels, review steps. Empty values show "—".' }, { value: 'strip', label: 'Strip', description: 'Key figures on one grey row.' },
    { value: 'stacked', label: 'Stacked', description: 'Label above value, in columns.' }] }, cols: { kind: 'state', states: ['default'] } }],
  playground: [sel('variant', 'Variant', [{ value: 'table', label: 'Table' }, { value: 'strip', label: 'Strip' }, { value: 'stacked', label: 'Stacked' }]), { kind: 'number', prop: 'columns', label: 'Columns (stacked)', min: 1, max: 4 }],
  usage: { anatomy: [['Label', 'Grey'], ['Value', 'Medium weight'], ['Divider', 'Table rows']], when: ['Read-only facts about one record'], whenNot: ['Editable values: use fields'],
    dos: ['Use the same label order everywhere a record appears'], donts: ["Don't leave a value blank; show \"—\""], accessibility: ['A real <dl> with <dt>/<dd> pairs'] },
};
export default detailList;
