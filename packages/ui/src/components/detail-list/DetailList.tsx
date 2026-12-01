import React from 'react';

export interface DetailItem { label: string; value?: React.ReactNode }
export interface DetailListProps {
  items: DetailItem[];
  /**
   * table: label/value rows with dividers (side panels, review steps).
   * strip: one horizontal row of key figures on a grey strip (run summaries).
   * stacked: label above value in a grid (cards, compact summaries).
   */
  variant?: 'table' | 'strip' | 'stacked';
  /** Label column width for table (rem string). */
  labelWidth?: string;
  /** Columns for stacked. */
  columns?: number;
  /** table: a border and radius around the rows (record detail on a white panel body). */
  bordered?: boolean;
  /** table: values at the right edge (filing details, totals) instead of in a column after the label. */
  valueAlign?: 'start' | 'end';
  /** Shown for empty values. */
  emptyText?: string;
}
/** Detail list (custom <dl>): label and value pairs (product key/value rows, definition table, strip). */
export function DetailList({ items, variant = 'table', labelWidth = 'var(--lds-component-detail-list-label)', columns = 2, emptyText = '—', bordered, valueAlign = 'start' }: DetailListProps) {
  return (
    <dl className={'lds-dl' + (bordered ? ' is-bordered' : '')} data-lds-variant={variant} data-lds-align={valueAlign} style={{ '--dl-label': labelWidth, '--dl-cols': columns } as React.CSSProperties}>
      {items.map(it => {
        const empty = it.value == null || it.value === '';
        return <div key={it.label} className="lds-dl__row"><dt className="lds-dl__label">{it.label}</dt><dd className={'lds-dl__value' + (empty ? ' is-empty' : '')}>{empty ? emptyText : it.value}</dd></div>;
      })}
    </dl>
  );
}
