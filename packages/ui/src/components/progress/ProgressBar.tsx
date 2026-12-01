import React from 'react';
import LinearProgress from '@mui/material/LinearProgress';
import { useId } from '../../lib/utils';

export interface ProgressBarProps {
  /** 0 to 100. Omit for indeterminate. */
  value?: number;
  label?: string;
  /** Use the label as the accessible name only (inside rows that already show the task name). */
  hideLabel?: boolean;
  /** Shows "62%" to the right of the track. */
  showValue?: boolean;
  tone?: 'primary' | 'success' | 'warning' | 'error';
  className?: string;
}
const TONE = { primary: 'var(--lds-color-background-brand-bold)', success: 'var(--lds-color-background-success-bold)', warning: 'var(--lds-color-icon-warning)', error: 'var(--lds-color-icon-danger)' };

/** Progress bar (MUI LinearProgress): uploads, generation and other long jobs. */
export function ProgressBar({ value, label, hideLabel, showValue, tone = 'primary', className }: ProgressBarProps) {
  const v = value == null ? undefined : Math.max(0, Math.min(100, value)); const id = useId('pb');
  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--lds-space-075)' }}>
      {label && !hideLabel && <div id={id} style={{ font: 'var(--lds-font-body-medium)', color: 'var(--lds-color-text-subtle)' }}>{label}</div>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--lds-space-150)' }}>
        <LinearProgress variant={v == null ? 'indeterminate' : 'determinate'} value={v} aria-labelledby={label && !hideLabel ? id : undefined} aria-label={label && !hideLabel ? undefined : label || 'Progress'}
          style={{ flex: 1, ['--lds-progress-tone' as string]: TONE[tone] }} classes={{ bar: 'lds-progress__bar' }} />
        {showValue && v != null && <span style={{ font: 'var(--lds-font-body-medium)', fontVariantNumeric: 'tabular-nums', color: 'var(--lds-color-text-subtle)', minWidth: 'var(--lds-space-500)', textAlign: 'right' }}>{Math.round(v)}%</span>}
      </div>
    </div>
  );
}
