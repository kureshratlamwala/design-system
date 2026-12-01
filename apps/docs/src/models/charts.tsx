import React from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
const ONE = { kind: 'state' as const, states: ['default'] };
const PERIODS = ['Aug 1', 'Aug 15', 'Aug 29', 'Sep 12', 'Sep 26', 'Oct 10', 'Oct 24', 'Nov 7'];
const GROUPS = ['Weekly field crew', 'Biweekly office', 'Monthly salaried', 'Seasonal crew'];
const W = (w: string, el: React.ReactNode) => <div style={{ width: '100%', minWidth: w }}>{el}</div>;

/* ---------------------------------------------------------------- Bar chart */
const barData = (set: string): { categories: string[]; series: UI.ChartSeries[] } => set === 'stacked'
  ? { categories: GROUPS, series: [{ label: 'Regular', data: [16420, 8210, 6400, 2310], stack: 'h' }, { label: 'Overtime', data: [2310, 410, 0, 380], stack: 'h' }, { label: 'Double time', data: [412, 0, 0, 96], stack: 'h' }] }
  : set === 'grouped' ? { categories: GROUPS, series: [{ label: 'Last period', data: [182400, 96200, 88100, 21400] }, { label: 'This period', data: [194250, 97900, 88100, 26800] }] }
  : { categories: GROUPS, series: [{ label: 'Gross pay', data: [194250, 97900, 88100, 26800] }] };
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

/* ---------------------------------------------------------------- Line chart */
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

/* ---------------------------------------------------------------- Donut chart */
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

/* ---------------------------------------------------------------- Sparkline (molecule) */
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

/* ---------------------------------------------------------------- Gauge (molecule) */
const gauge: DocModel = {
  id: 'gauge', name: 'Gauge', level: 'molecule', component: 'Gauge', exports: ['Gauge'], api: ['GaugeProps'],
  description: 'Progress toward a limit: budget used, hours toward overtime. Turns amber at 80% and red at 100% (thresholds configurable).',
  mui: 'MUI X Gauge', defaults: { value: 62, max: 100, label: 'Budget used' },
  render: p => <UI.Gauge {...P(p)} />,
  matrices: [{ id: 'level', title: 'Thresholds', rows: { prop: 'value', label: 'Value', options: [{ value: 62, label: 'Under', description: 'Blue.' }, { value: 86, label: 'Warning', description: 'At 80%: amber.' }, { value: 100, label: 'Limit', description: 'At 100%: red.' }] }, cols: ONE }],
  playground: [{ kind: 'number', prop: 'value', label: 'Value', min: 0, max: 120 }, { kind: 'text', prop: 'label', label: 'Label' }],
  usage: { anatomy: [['Arc', 'Reference arc grey, value arc in the level colour'], ['Figure', 'Percentage or text'], ['Label', 'Below']], when: ['One value against a limit'], whenNot: ['Several values: use BarChart or ProgressBar'], dos: ['Set thresholds that match the business rule'], donts: ["Don't use for completion of a task: use ProgressBar"], accessibility: ['A figure named with the label and percentage'] },
};

export const CHART_MODELS: DocModel[] = [sparkline, gauge, barChart, lineChart, donut];
