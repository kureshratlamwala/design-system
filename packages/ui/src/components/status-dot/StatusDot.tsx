import React from 'react';
import './status-dot.css';

export type StatusTone = 'success' | 'warning' | 'danger' | 'information' | 'neutral' | 'discovery';
export interface StatusDotProps {
  tone?: StatusTone;
  /** Text after the dot; the dot alone is decorative. */
  children?: React.ReactNode;
}

/** Status dot: an 0.5rem tone dot with an optional label ("Active", "On hold"). Colour is never the only signal. */
export function StatusDot({ tone = 'neutral', children }: StatusDotProps) {
  return <span className="lds-sdot" data-tone={tone}><span className="lds-sdot__dot" aria-hidden />{children}</span>;
}
