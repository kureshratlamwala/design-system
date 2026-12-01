/** segmented-progress: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, HOURS } from '../../../../../apps/docs/src/demo/specialised';

const segmented: DocModel = {
  id: 'segmented-progress', name: 'Segmented progress bar', level: 'molecule', component: 'SegmentedProgressBar', exports: ['SegmentedProgressBar'], api: ['SegmentedProgressBarProps', 'ProgressSegment'],
  description: 'One stacked bar split by category with a legend of percent and value. The hours breakdown on payroll runs: regular, overtime, double time, time off.',
  mui: 'Custom', defaults: { label: 'Hours breakdown', legend: true, set: 'hours' },
  render: p => { const { set, ...r } = p as { set?: string }; return <div style={{ width: '28rem' }}><UI.SegmentedProgressBar {...P(r)} segments={set === 'two' ? [{ label: 'Approved', value: 38, color: 'teal' }, { label: 'Pending', value: 4, color: 'orange' }] : HOURS} format={v => `${v.toLocaleString('en-US')} h`} /></div>; },
  toProps: ({ set, ...r }) => ({ ...r, segments: '{segments}' }),
  matrices: [{ id: 'data', title: 'Data × legend', rows: { prop: 'set', label: 'Data', options: [{ value: 'hours', label: 'Hours breakdown', description: 'Default colour order: blue, orange, purple, teal.' }, { value: 'two', label: 'Two categories', description: 'Colours set per segment.' }] },
    cols: { kind: 'prop', prop: 'legend', label: 'Legend', options: [{ value: true, label: 'With legend' }, { value: false, label: 'Bar only' }] } }],
  playground: [sel('set', 'Data', [{ value: 'hours', label: 'Hours breakdown' }, { value: 'two', label: 'Two categories' }]), { kind: 'toggle', prop: 'legend', label: 'Legend' }, { kind: 'text', prop: 'label', label: 'Label' }],
  usage: { anatomy: [['Track', '0.5rem, #eef2f6, 0.125rem gaps'], ['Segments', 'Chart colours: blue, orange #f79009, purple, teal #15b79e, pink, grey'], ['Legend', 'Dot, label, percent, value']],
    when: ['Showing how a total splits into a few categories'], whenNot: ['Progress toward a goal: use ProgressBar', 'More than six categories: use a table'], dos: ['Keep the same colour for the same category everywhere'], donts: ["Don't rely on colour alone: keep the legend"],
    accessibility: ['The bar is an image whose name lists every category with percent and value'] },
};
export default segmented;
