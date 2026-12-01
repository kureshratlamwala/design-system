import React from 'react';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableFooter from '@mui/material/TableFooter';
import { formatCurrency, formatHours, formatPercent } from '../../lib/format';

export interface SimpleColumn<R> {
  key: keyof R & string;
  header: string;
  type?: 'text' | 'number' | 'currency' | 'hours' | 'percent';
  render?: (row: R) => React.ReactNode;
  /** Sum this column in the totals row. */
  total?: boolean;
}
export interface SimpleTableProps<R> {
  columns: SimpleColumn<R>[];
  rows: R[];
  /** Caption for screen readers ("Earnings breakdown"). */
  label: string;
  /** Totals row label (default "Total"); shown when a column has total. */
  totalLabel?: string;
  size?: 'sm' | 'md';
  /** One row across the table when there are no rows ("No overrides added."). */
  emptyText?: React.ReactNode;
}
const NUM = ['number', 'currency', 'hours', 'percent'];
const fmt = (t: SimpleColumn<unknown>['type'], v: unknown) => v == null || v === '' ? '—' : t === 'currency' ? formatCurrency(Number(v), 'USD', { cents: true }) : t === 'hours' ? formatHours(Number(v)) : t === 'percent' ? formatPercent(Number(v)) : t === 'number' ? Number(v).toLocaleString('en-US') : String(v);

/** Simple table (MUI Table): a short static table inside a modal, panel or card (breakdowns, summaries). No sorting or paging; for real data use DataTable. */
export function SimpleTable<R extends Record<string, unknown>>({ columns, rows, label, totalLabel = 'Total', size = 'md', emptyText = 'Nothing added yet.' }: SimpleTableProps<R>) {
  const hasTotals = columns.some(c => c.total);
  return (
    <div className="lds-stable" data-lds-size={size}>
      <Table size={size === 'sm' ? 'small' : 'medium'}>
        <caption className="lds-visually-hidden">{label}</caption>
        <TableHead><TableRow>{columns.map(c => <TableCell key={c.key} align={NUM.includes(c.type ?? 'text') ? 'right' : 'left'} scope="col">{c.header}</TableCell>)}</TableRow></TableHead>
        <TableBody>{rows.length === 0 && <TableRow><TableCell colSpan={columns.length} className="lds-stable__empty">{emptyText}</TableCell></TableRow>}{rows.map((r, i) => <TableRow key={i}>{columns.map(c => <TableCell key={c.key} align={NUM.includes(c.type ?? 'text') ? 'right' : 'left'}>{c.render ? c.render(r) : fmt(c.type as never, r[c.key])}</TableCell>)}</TableRow>)}</TableBody>
        {hasTotals && <TableFooter><TableRow>{columns.map((c, i) => <TableCell key={c.key} align={NUM.includes(c.type ?? 'text') ? 'right' : 'left'}>
          {c.total ? fmt(c.type as never, rows.reduce((s, r) => s + (Number(r[c.key]) || 0), 0)) : i === 0 ? totalLabel : ''}</TableCell>)}</TableRow></TableFooter>}
      </Table>
    </div>
  );
}
