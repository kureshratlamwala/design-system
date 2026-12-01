/** sparkline: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/charts';

const sparkline: DocModel = {
  id: 'sparkline', name: 'Sparkline', level: 'molecule', component: 'Sparkline', exports: ['Sparkline'], api: ['SparklineProps'],
  description: 'A small trend without axes, inside a MetricCard or a table cell.',
  mui: 'MUI X SparkLineChart', defaults: { type: 'line', color: 'blue', area: true, label: 'Gross pay, last 8 pay periods, up 9%' },
  render: p => <div style={{ width: '16rem' }}><UI.Sparkline {...P(p)} data={[384, 392, 402, 399, 406, 412, 410, 419]} /></div>,
  toProps: r => ({ ...r, data: '{last8}' }),
  matrices: [{ id: 'type', title: 'Type × colour', rows: { prop: 'type', label: 'Type', options: [{ value: 'line', label: 'Line', description: 'Trend.' }, { value: 'bar', label: 'Bar', description: 'Per-period amounts.' }] },
    cols: { kind: 'prop', prop: 'color', label: 'Colour', options: [{ value: 'blue', label: 'Blue' }, { value: 'teal', label: 'Teal' }, { value: 'amber', label: 'Amber' }] } }],
  configurations: { title: 'In a metric card', items: [{ label: 'MetricCard footer', description: 'The trend under the figure.', props: {}, render: () => <div style={{ width: '18rem' }}><UI.MetricCard label="Gross pay" value="$418,750" trend={{ direction: 'up', value: '9%' }} footer={<UI.Sparkline data={[384, 392, 402, 399, 406, 412, 410, 419]} label="Gross pay, last 8 pay periods, up 9%" area />} /></div>, code: '<MetricCard label="Gross pay" value="$418,750" footer={<Sparkline data={last8} label="…" area />} />' }] },
  playground: [sel('type', 'Type', [{ value: 'line', label: 'Line' }, { value: 'bar', label: 'Bar' }]), sel('color', 'Colour', ['blue', 'purple', 'teal', 'amber', 'pink', 'gray'].map(c => ({ value: c, label: c }))), { kind: 'toggle', prop: 'area', label: 'Area' }],
  usage: { anatomy: [['Line or bars', 'No axes, 2.5rem tall'], ['Area', 'Optional fill']], when: ['Showing direction next to a figure'], whenNot: ['Reading exact values: use LineChart'], dos: ['Say the trend in the label'], donts: ["Don't add axes or legends"], accessibility: ['An image whose name states the trend'] },
};
export default sparkline;
