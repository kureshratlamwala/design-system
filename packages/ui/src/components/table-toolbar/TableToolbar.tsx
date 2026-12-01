import React from 'react';
import { cx } from '../../lib/utils';
import { Button } from '../button/Button';

export interface BulkActionBarProps {
  /** Number of selected rows. */
  count: number;
  /** Noun for the count ("employees"). */
  noun?: string;
  onClear: () => void;
  /** Bulk actions (buttons), primary last. */
  actions?: React.ReactNode;
  /** Floating dark bar at the bottom of the screen, for long pages where the table header scrolls away. */
  floating?: boolean;
}
/** Bulk action bar: "3 selected · Clear" and the actions for the selection. Inside the table toolbar, or floating. */
export function BulkActionBar({ count, noun = 'selected', onClear, actions, floating }: BulkActionBarProps) {
  return (
    <div className={cx('lds-bulkbar', floating && 'is-floating')} role="region" aria-label="Bulk actions" aria-live="polite">
      <span className="lds-bulkbar__count">{count} {noun === 'selected' ? 'selected' : `${noun} selected`}</span>
      <Button hierarchy={floating ? 'tertiary-gray' : 'link-color'} size="sm" onClick={onClear} >Clear</Button>
      <span className="lds-bulkbar__actions">{actions}</span>
    </div>
  );
}

export interface TableToolbarProps {
  /** Title on the left ("Employees"). */
  title?: React.ReactNode;
  /** Left: search, segmented control, filters. */
  start?: React.ReactNode;
  /** Right: Export, column settings, density. */
  end?: React.ReactNode;
  /** While rows are selected the toolbar turns into the bulk action bar. */
  selectedCount?: number;
  onClearSelection?: () => void;
  bulkActions?: React.ReactNode;
  noun?: string;
}
/** Table toolbar (product table card): the row above a table. Swaps to the bulk action bar while rows are selected. */
export function TableToolbar({ title, start, end, selectedCount = 0, onClearSelection, bulkActions, noun }: TableToolbarProps) {
  const bulk = selectedCount > 0 && onClearSelection;
  return (
    <div className={cx('lds-tbar', bulk && 'is-bulk')} role="toolbar" aria-label={typeof title === 'string' ? `${title} table tools` : 'Table tools'}>
      {bulk ? <BulkActionBar count={selectedCount} noun={noun} onClear={onClearSelection!} actions={bulkActions} />
        : <>{(title || start) && <div className="lds-tbar__start">{title && <span className="lds-tbar__title">{title}</span>}{start}</div>}{end && <div className="lds-tbar__end">{end}</div>}</>}
    </div>
  );
}
