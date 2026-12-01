import React from 'react';
import { Icon } from '../icon/Icon';

export interface ChangeSummaryProps {
  /** What is being replaced, and when it ends ("Ends Oct 31"). Omit for a first assignment. */
  from?: { label: string; note?: string };
  /** What replaces it, with its dates ("Nov 1 – Dec 31"). */
  to: { label: string; note?: string };
  /** box: inside a modal before saving. inline: inside a table cell. */
  variant?: 'box' | 'inline';
  /** Heading for box ("Change"). */
  title?: string;
}
/** Change summary (product, NEW): old value struck through with its end date, then the new value in blue with its dates. */
export function ChangeSummary({ from, to, variant = 'box', title }: ChangeSummaryProps) {
  return (
    <div className="lds-change" data-lds-variant={variant} role="group" aria-label={title || 'Change'}>
      {title && variant === 'box' && <div style={{ fontWeight: 'var(--lds-font-weight-semibold)', color: 'var(--lds-color-text)' }}>{title}</div>}
      {from && <div className="lds-change__line"><span className="lds-change__old"><span className="lds-visually-hidden">Current: </span>{from.label}</span>{from.note && <span className="lds-change__old-note">{from.note}</span>}</div>}
      <div className="lds-change__line">
        {from && <span className="lds-change__arrow" aria-hidden><Icon name="arrow-right" size={14} /></span>}
        <span className="lds-change__new"><span className="lds-visually-hidden">New: </span>{to.label}</span>{to.note && <span className="lds-change__new-note">{to.note}</span>}
      </div>
    </div>
  );
}
