import React, { Children, useState } from 'react';
import { SearchField } from '../text-field/TextField';
import { FilterChipGroup } from '../filter-chip/FilterChip';
import { Button } from '../button/Button';
import { Badge } from '../badge/Badge';

export interface FilterBarProps {
  /** Search box at the start. */
  search?: { value: string; onChange: (v: string) => void; placeholder?: string; label?: string };
  /** FilterChips. */
  children?: React.ReactNode;
  /** Number of applied filters (shows Reset all, and the count on the Filters toggle). */
  appliedCount?: number;
  onResetAll?: () => void;
  /** Right-side actions (Export, column settings). */
  actions?: React.ReactNode;
  /** Product "collapsible filter bar": chips hide behind a "Filters · N" toggle until opened. */
  collapsible?: boolean;
  defaultExpanded?: boolean;
  /** "More filters" after the chips: opens the FiltersPanel with every category (timesheets, payroll run). */
  onMoreFilters?: () => void;
}

/** Filter bar (product): search, filter chips with Reset all, and actions, above a table or list. */
export function FilterBar({ search, children, appliedCount = 0, onResetAll, actions, collapsible, defaultExpanded = false, onMoreFilters }: FilterBarProps) {
  const [open, setOpen] = useState(defaultExpanded); const show = !collapsible || open;
  const hasChips = Children.count(children) > 0;
  return (
    <div className="lds-filterbar" role="search">
      {search && <SearchField aria-label={search.label || search.placeholder || 'Search'} placeholder={search.placeholder} value={search.value} onChange={search.onChange} />}
      {collapsible && hasChips && <Button hierarchy="secondary-gray" size="sm" leadingIcon="filter-funnel-01" aria-expanded={open} onClick={() => setOpen(o => !o)}
        className={appliedCount > 0 ? 'lds-filterbar__toggle is-applied' : 'lds-filterbar__toggle'}>
        Filters{appliedCount > 0 && <Badge size="sm" shape="square" variant="bold" color="information" label={`${appliedCount} applied`}>{appliedCount}</Badge>}</Button>}
      {show && hasChips && <div className="lds-filterbar__chips"><FilterChipGroup hasApplied={appliedCount > 0} onResetAll={onResetAll}>{children}</FilterChipGroup>
        {onMoreFilters && <Button hierarchy="link-color" size="sm" leadingIcon="filter-funnel-01" onClick={onMoreFilters}>More filters</Button>}</div>}
      {actions && <div className="lds-filterbar__end">{actions}</div>}
    </div>
  );
}
