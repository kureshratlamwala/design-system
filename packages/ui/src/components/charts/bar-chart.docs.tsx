/** bar-chart: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, ONE, W, barData } from '../../../../../apps/docs/src/demo/charts';

const barChart: DocModel = {
  id: 'bar-chart', wide: true, name: 'Bar chart', level: 'organism', component: 'BarChart', exports: ['BarChart', 'ChartSeries', 'ChartColor', 'ChartFormat'], api: ['BarChartProps', 'ChartSeries'],
  description: 'Compare amounts across categories: gross pay by pay group, hours by type. Grouped, stacked or horizontal. Every chart carries a hidden data table for screen readers.',
  mui: 'MUI X Charts BarChart', defaults: { set: 'single', orientation: 'vertical', format: 'currency', label: 'Gross pay by pay group' },
  render: p => { const { set, ...r } = p as { set?: string; label?: string }; const d = barData(String(set)); return W('40rem', <UI.BarChart {...P(r)} categories={d.categories} series={d.series} format={set === 'stacked' ? 'hours' : 'currency'} label={set === 'stacked' ? 'Hours by type and pay group' : String(r.label)} />); },
  toProps: ({ set, ...r }) => ({ ...r, categories: '{payGroups}', series: set === 'stacked' ? '{[{ label: "Regular", data, stack: "h" }, …]}' : '{[{ label: "Gross pay", data }]}', format: set === 'stacked' ? 'hours' : r.format }),
  matrices: [{ id: 'data', title: 'Series', rows: { prop: 'set', label: 'Series', options: [{ value: 'single', label: 'Single', description: 'One measure.' }, { value: 'grouped', label: 'Grouped', description: 'Compare periods side by side; legend on.' }, { value: 'stacked', label: 'Stacked', description: 'Parts of a total (same stack id).' }] }, cols: ONE }],
  configurations: { title: 'Configurations', items: [{ label: 'Horizontal', description: 'Long category names or rankings.', props: { orientation: 'horizontal', set: 'single' } }, { label: 'Loading', description: 'Skeleton at the chart height.', props: { loading: true } }] },
  playground: [sel('set', 'Series', [{ value: 'single', label: 'Single' }, { value: 'grouped', label: 'Grouped' }, { value: 'stacked', label: 'Stacked' }]), sel('orientation', 'Orientation', [{ value: 'vertical', label: 'Vertical' }, { value: 'horizontal', label: 'Horizontal' }]), { kind: 'toggle', prop: 'loading', label: 'Loading' }],
  usage: { anatomy: [['Bars', 'Chart colours in order; 0.25rem corners'], ['Value axis', 'Compact values ($194K), slate grid lines'], ['Category axis', 'No line or ticks'], ['Legend', 'Below, with more than one series'], ['Tooltip', 'Full values']],
    when: ['Comparing a few categories', 'Showing parts of a total over categories (stacked)'], whenNot: ['Trends over time: use LineChart', 'One share of a total: use DonutChart'], dos: ['Keep the same colour for the same series across a page', 'Sort categories when order has no meaning'], donts: ["Don't use more than six series"],
    accessibility: ['A figure named by label; a visually hidden table lists every value'] },
};
export default barChart;
