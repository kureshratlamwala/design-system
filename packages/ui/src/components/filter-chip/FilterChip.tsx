import React, { useMemo, useState } from 'react';
import Popover from '@mui/material/Popover';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import { cx, useId } from '../../lib/utils';
import { Icon } from '../icon/Icon';
import { Button } from '../button/Button';
import { SearchField } from '../text-field/TextField';

export interface FilterOption { value: string; label: string; /** Second line or code ("EMP-1042"). */ description?: string }

export interface FilterChipProps {
  /** Filter name ("Pay group"). */
  label: string;
  /** Applied value ("Weekly field crew"); omit when nothing is applied. */
  value?: string;
  /** Number of applied values when there is more than one ("Union · 3"). */
  count?: number;
  /** Opens the filter's picker. */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** Clears this filter. Shown only when a value is applied. */
  onClear?: () => void;
  /** The filter's picker is open. */
  expanded?: boolean;
  disabled?: boolean;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
  /**
   * The filter's choices. With options the chip opens its own menu: nothing is applied until a choice is made
   * (single: picking closes the menu; multiple: tick, then Apply). value/count/onClick are then derived.
   */
  options?: FilterOption[];
  multiple?: boolean;
  /** Applied values (controlled). */
  selected?: string[];
  defaultSelected?: string[];
  onChange?: (values: string[]) => void;
  /** Search box above the choices (default: on above 8 options). */
  searchable?: boolean;
}

/**
 * Filter chip (product, custom on buttons): "Label" in blue when empty; "Label: value" on a tinted chip with a clear button once applied.
 * The chip opens the filter's picker (a Select menu or a Popup); FilterChipGroup adds "Reset all".
 */
export function FilterChip(props: FilterChipProps) {
  return props.options ? <FilterChipWithMenu {...props} options={props.options} /> : <ChipButton {...props} />;
}

function ChipButton({ label, value, count, onClick, onClear, expanded, disabled, forceState, menuId }: FilterChipProps & { menuId?: string }) {
  const active = value != null || (count ?? 0) > 0;
  return (
    <span className={cx('lds-fchip', active && 'is-active', disabled && 'is-disabled')} data-lds-state={forceState}>
      <button type="button" className="lds-fchip__main" onClick={onClick} aria-haspopup={menuId ? 'menu' : 'dialog'} aria-expanded={expanded ?? false} aria-controls={expanded ? menuId : undefined} disabled={disabled}
        aria-label={active ? `${label}: ${value ?? ''}${count && count > 1 ? `, ${count} selected` : ''}. Change filter` : `Filter by ${label}`}>
        <span className="lds-fchip__label">{label}{value != null && ':'}</span>
        {value != null && <span className="lds-fchip__value">{value}</span>}
        {count != null && count > 1 && <span className="lds-fchip__count">{count}</span>}
        {!active && <Icon name="chevron-down" size={16} />}
      </button>
      {active && onClear && <button type="button" className="lds-fchip__clear" aria-label={`Clear ${label}`} onClick={onClear} disabled={disabled}><Icon name="x" size={14} /></button>}
    </span>
  );
}

function FilterChipWithMenu({ options, multiple, selected, defaultSelected = [], onChange, searchable, label, ...rest }: FilterChipProps & { options: FilterOption[] }) {
  const [inner, setInner] = useState<string[]>(defaultSelected); const applied = selected ?? inner;
  const set = (v: string[]) => { if (selected === undefined) setInner(v); onChange?.(v); };
  const [anchor, setAnchor] = useState<HTMLElement | null>(null); const [draft, setDraft] = useState<string[]>([]); const [q, setQ] = useState('');
  const menuId = useId('fmenu'); const open = Boolean(anchor);
  const find = (v: string) => options.find(o => o.value === v)?.label ?? v;
  const shown = useMemo(() => options.filter(o => !q || `${o.label} ${o.description ?? ''}`.toLowerCase().includes(q.toLowerCase())), [options, q]);
  const openMenu = (e: React.MouseEvent<HTMLButtonElement>) => { setDraft(applied); setQ(''); setAnchor(e.currentTarget.closest('.lds-fchip') as HTMLElement); };
  const close = () => setAnchor(null);
  const pick = (v: string) => { if (multiple) setDraft(d => (d.includes(v) ? d.filter(x => x !== v) : [...d, v])); else { set([v]); close(); } };
  const search = searchable ?? options.length > 8;
  return <>
    <ChipButton {...rest} label={label} menuId={menuId} expanded={open} onClick={openMenu}
      value={applied.length ? find(applied[0]) : undefined} count={applied.length > 1 ? applied.length : undefined} onClear={() => set([])} />
    <Popover open={open} anchorEl={anchor} onClose={close} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }} transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      slotProps={{ paper: { className: 'lds-menu-paper lds-fmenu' } }}>
      {search && <div className="lds-fmenu__search"><SearchField aria-label={`Search ${label}`} placeholder="Search" value={q} onChange={v => setQ(String(v))} autoFocus /></div>}
      <MenuList id={menuId} aria-label={label} autoFocusItem={open && !search} className="lds-menu-list lds-fmenu__list" onKeyDown={e => { if (e.key === 'Tab') close(); }}>
        {shown.map(o => { const on = (multiple ? draft : applied).includes(o.value);
          return <MenuItem key={o.value} className="lds-opt" role={multiple ? 'menuitemcheckbox' : 'menuitemradio'} aria-checked={on} onClick={() => pick(o.value)}>
            {multiple && <span className="lds-cbx" aria-hidden>{on && <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg>}</span>}
            <span className="lds-opt__body"><span className="lds-opt__label">{o.label}</span>{o.description && <span className="lds-opt__meta">{o.description}</span>}</span>
            {!multiple && on && <span className="lds-opt__tick" aria-hidden><Icon name="check" size={16} /></span>}
          </MenuItem>; })}
        {!shown.length && <li className="lds-fmenu__empty" role="presentation">No matches</li>}
      </MenuList>
      {multiple && <div className="lds-fmenu__foot">
        <Button size="sm" hierarchy="tertiary-gray" onClick={() => setDraft([])} disabled={!draft.length}>Clear</Button>
        <Button size="sm" onClick={() => { set(draft); close(); }}>Apply{draft.length ? ` (${draft.length})` : ''}</Button>
      </div>}
    </Popover>
  </>;
}

export interface FilterChipGroupProps {
  children: React.ReactNode;
  /** Resets every filter; shown while at least one is applied. */
  onResetAll?: () => void;
  hasApplied?: boolean;
  /** Accessible name of the group. */
  label?: string;
}
/** A row of filter chips with "Reset all" (Figma: filter bar chips; product: Employee selection, Push to payroll, Tax Center). */
export function FilterChipGroup({ children, onResetAll, hasApplied, label = 'Filters' }: FilterChipGroupProps) {
  return (
    <div className="lds-fchips" role="group" aria-label={label}>
      {children}
      {hasApplied && onResetAll && <button type="button" className="lds-fchips__reset" onClick={onResetAll}>Reset all</button>}
    </div>
  );
}
