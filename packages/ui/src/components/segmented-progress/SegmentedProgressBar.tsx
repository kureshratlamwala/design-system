import React from 'react';

export type SegmentColor = 'blue' | 'orange' | 'purple' | 'teal' | 'pink' | 'gray';
export interface ProgressSegment { label: string; value: number; color?: SegmentColor }
export interface SegmentedProgressBarProps {
  segments: ProgressSegment[];
  /** Defaults to the sum of the segments. */
  total?: number;
  /** Formats legend values ("1,240.5 h"). */
  format?: (value: number) => string;
  /** Legend under the bar: dot, label, percent, value. */
  legend?: boolean;
  /** Accessible name ("Hours breakdown"). */
  label: string;
}
const ORDER: SegmentColor[] = ['blue', 'orange', 'purple', 'teal', 'pink', 'gray'];

/** Segmented progress bar (product, NEW): one stacked bar split by category (regular, overtime, double time, time off) with a legend. */
export function SegmentedProgressBar({ segments, total, format = v => v.toLocaleString('en-US'), legend = true, label }: SegmentedProgressBarProps) {
  const sum = total ?? segments.reduce((s, x) => s + x.value, 0);
  const pct = (v: number) => (sum > 0 ? (v / sum) * 100 : 0);
  const rows = segments.map((s, i) => ({ ...s, color: s.color ?? ORDER[i % ORDER.length], pct: pct(s.value) }));
  const pctText = (p: number) => `${p < 1 && p > 0 ? '<1' : Math.round(p)}%`;
  return (
    <div className="lds-segbar">
      <div className="lds-segbar__track" role="img" aria-label={`${label}: ${rows.map(r => `${r.label} ${pctText(r.pct)} (${format(r.value)})`).join(', ')}`}>
        {rows.filter(r => r.pct > 0).map(r => <span key={r.label} className="lds-segbar__seg" data-lds-color={r.color} style={{ width: `${r.pct}%` }} />)}
      </div>
      {legend && (
        <ul className="lds-segbar__legend" aria-hidden>
          {rows.map(r => (
            <li key={r.label}><span className="lds-segbar__dot" data-lds-color={r.color} /><span className="lds-segbar__label">{r.label}</span><span className="lds-segbar__pct">{pctText(r.pct)}</span><span className="lds-segbar__value">{format(r.value)}</span></li>
          ))}
        </ul>
      )}
    </div>
  );
}
