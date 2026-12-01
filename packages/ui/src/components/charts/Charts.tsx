import React from 'react';
import { BarChart as MuiBarChart, LineChart as MuiLineChart, PieChart as MuiPieChart, SparkLineChart, Gauge as MuiGauge, gaugeClasses } from '@mui/x-charts-premium';
import { tokens } from '../../../../tokens/src/tokens';
import { useRootPx } from '../../lib/useRootPx';
import { formatCurrency, formatHours, formatPercent } from '../../lib/format';
import { Skeleton } from '../skeleton/Skeleton';

/** Chart palette in order (tokens color.chart.1–6), plus grey for "other". */
export type ChartColor = 'blue' | 'purple' | 'orange' | 'pink' | 'teal' | 'amber' | 'gray';
const T = (n: string) => tokens[n].value;
const COLOR: Record<ChartColor, string> = { blue: T('color.chart.1'), purple: T('color.chart.2'), orange: T('color.chart.3'), pink: T('color.chart.4'), teal: T('color.chart.5'), amber: T('color.chart.6'), gray: T('color.icon.subtlest') };
export const CHART_PALETTE = [COLOR.blue, COLOR.amber, COLOR.purple, COLOR.teal, COLOR.pink, COLOR.orange];
const pick = (c: ChartColor | undefined, i: number) => (c ? COLOR[c] : CHART_PALETTE[i % CHART_PALETTE.length]);

/** How values read in axes, tooltips and the data table. */
export type ChartFormat = 'number' | 'currency' | 'hours' | 'percent' | ((v: number) => string);
export function formatChartValue(v: number | null | undefined, f: ChartFormat = 'number', compact = false) {
  if (v == null) return '—';
  if (typeof f === 'function') return f(v);
  if (f === 'currency') return compact && Math.abs(v) >= 1000 ? `$${new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(v)}` : formatCurrency(v, 'USD', { cents: !compact });
  if (f === 'hours') return compact ? `${new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(v)} h` : formatHours(v);
  if (f === 'percent') return formatPercent(v);
  return compact ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(v) : v.toLocaleString('en-US');
}

export interface ChartSeries { label: string; data: Array<number | null>; color?: ChartColor; /** Series with the same stack id stack. */ stack?: string }
interface CommonProps {
  /** Accessible name and the data table caption ("Gross pay by pay group"). */
  label: string;
  /** Height in rem (default 18). */
  height?: number;
  format?: ChartFormat;
  loading?: boolean;
  /** Legend under the chart (default: on with more than one series). */
  legend?: boolean;
}

/** Visually hidden data table: the chart's numbers for screen readers (and copy/paste). */
function DataTableFallback({ label, categories, series, format }: { label: string; categories: string[]; series: ChartSeries[]; format?: ChartFormat }) {
  return <table className="lds-visually-hidden"><caption>{label}</caption>
    <thead><tr><th scope="col">Category</th>{series.map(s => <th key={s.label} scope="col">{s.label}</th>)}</tr></thead>
    <tbody>{categories.map((c, i) => <tr key={c}><th scope="row">{c}</th>{series.map(s => <td key={s.label}>{formatChartValue(s.data[i], format)}</td>)}</tr>)}</tbody></table>;
}
function useChartBase(height: number) {
  const rem = useRootPx();
  return {
    rem, px: height * rem,
    tick: { fontSize: 0.75 * rem, fill: T('color.text.subtlest'), fontFamily: 'inherit' },
    margin: { top: 0.5 * rem, right: 0.75 * rem, bottom: 0.25 * rem, left: 0.25 * rem },
  };
}
const Loading = ({ height }: { height: number }) => <Skeleton shape="rect" width="100%" height={`${height}rem`} />;
const legendProps = { slotProps: { legend: { direction: 'horizontal' as const, position: { vertical: 'bottom' as const, horizontal: 'center' as const } } } };

export interface BarChartProps extends CommonProps {
  categories: string[];
  series: ChartSeries[];
  /** horizontal: categories down the side (long names, rankings). */
  orientation?: 'vertical' | 'horizontal';
}
/** Bar chart (MUI X Charts): compare amounts across categories; stack series with the same stack id. */
export function BarChart({ label, categories, series, orientation = 'vertical', height = 18, format = 'number', loading, legend }: BarChartProps) {
  const b = useChartBase(height);
  if (loading) return <Loading height={height} />;
  const horiz = orientation === 'horizontal';
  const band = { scaleType: 'band' as const, data: categories, tickLabelStyle: b.tick, disableLine: true, disableTicks: true };
  const value = { valueFormatter: (v: number | null) => formatChartValue(v, format, true), tickLabelStyle: b.tick, disableLine: true, disableTicks: true, width: horiz ? undefined : 3.5 * b.rem };
  return <figure className="lds-chart" aria-label={label}>
    <MuiBarChart height={b.px} margin={b.margin} layout={horiz ? 'horizontal' : 'vertical'} borderRadius={0.25 * b.rem} grid={horiz ? { vertical: true } : { horizontal: true }}
      xAxis={[horiz ? value : band] as never} yAxis={[horiz ? { ...band, width: 8 * b.rem } : value] as never}
      series={series.map((s, i) => ({ data: s.data, label: s.label, color: pick(s.color, i), stack: s.stack, valueFormatter: (v: number | null) => formatChartValue(v, format) }))}
      hideLegend={!(legend ?? series.length > 1)} {...legendProps} />
    <DataTableFallback label={label} categories={categories} series={series} format={format} />
  </figure>;
}

export interface LineChartProps extends CommonProps {
  categories: string[];
  series: ChartSeries[];
  /** Fill under the lines (one series: totals over time). */
  area?: boolean;
}
/** Line chart (MUI X Charts): trends over pay periods or months. */
export function LineChart({ label, categories, series, area, height = 18, format = 'number', loading, legend }: LineChartProps) {
  const b = useChartBase(height);
  if (loading) return <Loading height={height} />;
  return <figure className="lds-chart" aria-label={label}>
    <MuiLineChart height={b.px} margin={b.margin} grid={{ horizontal: true }}
      xAxis={[{ scaleType: 'point', data: categories, tickLabelStyle: b.tick, disableLine: true, disableTicks: true }]}
      yAxis={[{ valueFormatter: (v: number | null) => formatChartValue(v, format, true), tickLabelStyle: b.tick, disableLine: true, disableTicks: true, width: 3.5 * b.rem }]}
      series={series.map((s, i) => ({ data: s.data, label: s.label, color: pick(s.color, i), area, curve: 'monotoneX' as const, showMark: false, valueFormatter: (v: number | null) => formatChartValue(v, format) }))}
      hideLegend={!(legend ?? series.length > 1)} {...legendProps} />
    <DataTableFallback label={label} categories={categories} series={series} format={format} />
  </figure>;
}

export interface DonutSlice { label: string; value: number; color?: ChartColor }
export interface DonutChartProps extends Omit<CommonProps, 'legend'> {
  data: DonutSlice[];
  /** Figure in the hole ("$84,210" over "Gross pay"). */
  center?: { value: string; label?: string };
  /** Legend beside the donut with values and shares (default on). */
  legend?: boolean;
}
/** Donut chart (MUI X Charts pie): how a total splits; keep to six slices or fewer. */
export function DonutChart({ label, data, center, height = 14, format = 'number', loading, legend = true }: DonutChartProps) {
  const b = useChartBase(height);
  if (loading) return <Loading height={height} />;
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = (b.px / 2) - 0.25 * b.rem;
  return <figure className="lds-chart lds-donut" aria-label={label}>
    <div className="lds-donut__plot" style={{ width: `${height}rem`, height: `${height}rem` }}>
      <MuiPieChart height={b.px} width={b.px} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} hideLegend
        series={[{ data: data.map((d, i) => ({ id: d.label, value: d.value, label: d.label, color: pick(d.color, i) })), innerRadius: r * 0.68, outerRadius: r, paddingAngle: 1.5, cornerRadius: 0.1875 * b.rem,
          valueFormatter: v => formatChartValue(v.value, format) }]} />
      {center && <div className="lds-donut__center" aria-hidden><span className="lds-donut__value">{center.value}</span>{center.label && <span className="lds-donut__label">{center.label}</span>}</div>}
    </div>
    {legend && <ul className="lds-donut__legend" aria-hidden>{data.map((d, i) => <li key={d.label}><span className="lds-donut__dot" style={{ background: pick(d.color, i) }} /><span className="lds-donut__name">{d.label}</span>
      <span className="lds-donut__num">{formatChartValue(d.value, format)}</span><span className="lds-donut__pct">{total ? Math.round((d.value / total) * 100) : 0}%</span></li>)}</ul>}
    <DataTableFallback label={label} categories={data.map(d => d.label)} series={[{ label: 'Value', data: data.map(d => d.value) }]} format={format} />
  </figure>;
}

export interface SparklineProps {
  data: number[];
  /** Accessible summary ("Gross pay, last 8 pay periods, up 12%"). */
  label: string;
  type?: 'line' | 'bar';
  color?: ChartColor;
  /** Fill under the line. */
  area?: boolean;
  /** Height in rem (default 2.5); width fills the container. */
  height?: number;
}
/** Sparkline (MUI X SparkLineChart): a small trend with no axes, inside MetricCard or a table cell. */
export function Sparkline({ data, label, type = 'line', color = 'blue', area, height = 2.5 }: SparklineProps) {
  const rem = useRootPx();
  return <span className="lds-sparkline" role="img" aria-label={label} style={{ height: `${height}rem` }}>
    <SparkLineChart data={data} height={height * rem} plotType={type} area={area} color={COLOR[color]} curve="monotoneX" margin={{ top: 0.125 * rem, bottom: 0.125 * rem, left: 0, right: 0 }} />
  </span>;
}

export interface GaugeProps {
  value: number;
  max?: number;
  /** Accessible name ("Budget used"). */
  label: string;
  /** Text in the middle (default: the percentage). */
  text?: string;
  /** Size in rem (default 8). */
  size?: number;
  /** warning above this share (0–1), danger above `danger`. */
  warning?: number;
  danger?: number;
}
/** Gauge (MUI X): progress toward a limit (budget used, hours toward overtime). Turns amber, then red, at thresholds. */
export function Gauge({ value, max = 100, label, text, size = 8, warning = 0.8, danger = 1 }: GaugeProps) {
  const rem = useRootPx(); const share = max ? value / max : 0;
  const fill = share >= danger ? T('color.icon.danger') : share >= warning ? T('color.chart.6') : COLOR.blue;
  return <figure className="lds-chart lds-gauge" aria-label={`${label}: ${Math.round(share * 100)}%`} style={{ width: `${size}rem` }}>
    <MuiGauge width={size * rem} height={size * rem * 0.75} value={Math.min(value, max)} valueMax={max} startAngle={-110} endAngle={110} innerRadius="78%" cornerRadius="50%"
      text={() => text ?? `${Math.round(share * 100)}%`}
      sx={{ [`& .${gaugeClasses.valueArc}`]: { fill }, [`& .${gaugeClasses.referenceArc}`]: { fill: T('color.background.neutral') }, [`& .${gaugeClasses.valueText} text`]: { fontSize: size * rem * 0.16, fontWeight: 'var(--lds-font-weight-semibold)', fill: T('color.text') } }} />
    <figcaption className="lds-gauge__label">{label}</figcaption>
  </figure>;
}
