import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';

export interface SpinnerProps {
  /** Diameter in design units, rendered as rem (16 = 1rem): 20 = 1.25rem default, 16 = 1rem in buttons. */
  size?: number;
  /** Accessible name announced to screen readers. */
  label?: string;
  className?: string;
}

/** Spinner (MUI CircularProgress): a short wait inside a control. Inherits the text colour. */
export function Spinner({ size = 20, label = 'Loading', className }: SpinnerProps) {
  return <CircularProgress size={`${size / 16}rem`} aria-label={label} className={className} />;
}
