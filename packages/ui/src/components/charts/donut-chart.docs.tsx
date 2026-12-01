/** donut-chart: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, ONE, W } from '../../../../../apps/docs/src/demo/charts';

const donut: DocModel = {
  id: 'donut-chart', wide: true, name: 'Donut chart', level: 'organism', component: 'DonutChart', exports: ['DonutChart', 'DonutSlice'], api: ['DonutChartProps', 'DonutSlice'],
  description: 'How one total splits: earnings by type, headcount by union. The total sits in the hole; the legend lists values and shares.',
  mui: 'MUI X Charts PieChart', defaults: { center: true, legend: true, label: 'Earnings by type' },
  render: p => { const { center, ...r } = p as { center?: boolean }; return W('36rem', <UI.DonutChart {...P(r)} format="currency" center={center ? { value: '$418,750', label: 'Gross pay' } : undefined}
    data={[{ label: 'Regular', value: 341200 }, { label: 'Overtime', value: 48900 }, { label: 'Double time', value: 9100 }, { label: 'Bonus', value: 12400 }, { label: 'Reimbursements', value: 7150 }]} />); },
  toProps: ({ center, ...r }) => ({ ...r, data: '{earnings}', center: center ? '{{ value: "$418,750", label: "Gross pay" }}' : undefined, format: 'currency' }),
  matrices: [{ id: 'legend', title: 'Legend', rows: { prop: 'legend', label: 'Legend', options: [{ value: true, label: 'With legend', description: 'Values and shares beside the donut.' }, { value: false, label: 'Donut only', description: 'When a table nearby has the numbers.' }] }, cols: ONE }],
  playground: [{ kind: 'toggle', prop: 'center', label: 'Total in the hole' }, { kind: 'toggle', prop: 'legend', label: 'Legend' }],
  usage: { anatomy: [['Ring', '68% hole, 1.5° gaps, rounded ends'], ['Centre', 'Total and its name'], ['Legend', 'Dot, name, value, share']], when: ['One total split into six or fewer parts'], whenNot: ['Comparing totals: use BarChart'], dos: ['Order slices largest first'], donts: ["Don't use more than six slices; group the rest as Other"],
    accessibility: ['A figure named by label; a visually hidden table lists every value'] },
};
export default donut;
