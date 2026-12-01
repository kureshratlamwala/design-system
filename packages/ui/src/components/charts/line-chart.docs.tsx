/** line-chart: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, ONE, PERIODS, W } from '../../../../../apps/docs/src/demo/charts';

const lineChart: DocModel = {
  id: 'line-chart', wide: true, name: 'Line chart', level: 'organism', component: 'LineChart', exports: ['LineChart'], api: ['LineChartProps'],
  description: 'Trends over pay periods or months: labour cost, headcount, overtime. One series can fill as an area.',
  mui: 'MUI X Charts LineChart', defaults: { set: 'two', label: 'Labour cost by pay period' },
  render: p => { const { set, ...r } = p as { set?: string }; const series: UI.ChartSeries[] = set === 'area' ? [{ label: 'Gross pay', data: [384200, 391800, 402100, 398700, 405600, 412300, 409900, 418750] }]
    : [{ label: 'Gross pay', data: [384200, 391800, 402100, 398700, 405600, 412300, 409900, 418750] }, { label: 'Employer taxes', data: [29400, 30100, 30900, 30600, 31200, 31700, 31500, 32200] }];
    return W('40rem', <UI.LineChart {...P(r)} categories={PERIODS} series={series} area={set === 'area'} format="currency" />); },
  toProps: ({ set, ...r }) => ({ ...r, categories: '{periods}', series: '{series}', area: set === 'area' ? true : undefined, format: 'currency' }),
  matrices: [{ id: 'series', title: 'Series', rows: { prop: 'set', label: 'Series', options: [{ value: 'two', label: 'Lines', description: 'Compare measures over time.' }, { value: 'area', label: 'Area', description: 'One total over time.' }] }, cols: ONE }],
  playground: [sel('set', 'Series', [{ value: 'two', label: 'Lines' }, { value: 'area', label: 'Area' }]), { kind: 'toggle', prop: 'loading', label: 'Loading' }],
  usage: { anatomy: [['Lines', 'Smooth, no markers; markers appear on hover'], ['Axes', 'Pay periods across, compact values up'], ['Legend', 'With more than one series']], when: ['Change over time'], whenNot: ['Comparing categories: use BarChart'], dos: ['Start the value axis at zero for money'], donts: ["Don't plot more than four lines"],
    accessibility: ['A figure named by label; a visually hidden table lists every value'] },
};
export default lineChart;
