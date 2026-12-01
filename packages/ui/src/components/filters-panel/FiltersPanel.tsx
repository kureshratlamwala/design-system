import React, { useEffect, useMemo, useState } from 'react';
import { SidePanel } from '../side-panel/SidePanel';
import { Button } from '../button/Button';
import { Checkbox } from '../checkbox/Checkbox';
import { TextField } from '../text-field/TextField';
import { Icon } from '../icon/Icon';
import { cx } from '../../lib/utils';

import type { FilterOption } from '../filter-chip/FilterChip';
export interface FilterCategory {
  id: string;
  label: string;
  options: FilterOption[];
  /** favorites: pinned at the top of the rail. Default all. */
  group?: 'favorites' | 'all';
  /** Placeholder for the options search ("Search projects"). Search shows when there are more than five options. */
  searchPlaceholder?: string;
}
export type FilterValue = Record<string, string[]>;

export interface FiltersPanelProps {
  open: boolean;
  onClose: () => void;
  categories: FilterCategory[];
  /** Applied filters: category id → selected option values. */
  value: FilterValue;
  /** Apply all filters: the panel closes. */
  onApply: (value: FilterValue) => void;
  title?: string;
  /** Live result count for the draft ("481 of 508 employees match"). */
  matchLabel?: (draft: FilterValue) => React.ReactNode;
  /** Docs only. */
  inline?: boolean;
}

/**
 * Filters panel (product, NEW: payroll run, time off, timesheets): every filter for a list in one side panel.
 * A category rail (search, favourites, all filters; a dot marks categories with values) beside the options of the chosen category
 * (search, select all, checkboxes with descriptions). Changes are a draft until Apply all filters.
 */
export function FiltersPanel({ open, onClose, categories, value, onApply, title = 'Filters', matchLabel, inline }: FiltersPanelProps) {
  const [draft, setDraft] = useState<FilterValue>(value);
  const [cur, setCur] = useState(categories[0]?.id);
  const [railQ, setRailQ] = useState(''); const [optQ, setOptQ] = useState('');
  useEffect(() => { if (open) setDraft(value); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => setOptQ(''), [cur]);
  const cat = categories.find(c => c.id === cur) ?? categories[0];
  const picked = draft[cat?.id] ?? [];
  const shown = useMemo(() => cat ? cat.options.filter(o => o.label.toLowerCase().includes(optQ.trim().toLowerCase())) : [], [cat, optQ]);
  const set = (vals: string[]) => setDraft(d => ({ ...d, [cat.id]: vals }));
  const toggle = (v: string) => set(picked.includes(v) ? picked.filter(x => x !== v) : [...picked, v]);
  const allOn = shown.length > 0 && shown.every(o => picked.includes(o.value)); const someOn = shown.some(o => picked.includes(o.value));
  const rail = (group: 'favorites' | 'all', heading: string) => {
    const list = categories.filter(c => (c.group ?? 'all') === group && c.label.toLowerCase().includes(railQ.trim().toLowerCase()));
    if (!list.length) return null;
    return <div className="lds-fpanel__group" role="group" aria-label={heading}>
      <div className="lds-fpanel__group-title" aria-hidden>{heading}</div>
      {list.map(c => { const n = (draft[c.id] ?? []).length;
        return <button key={c.id} type="button" className={cx('lds-fpanel__cat', c.id === cat?.id && 'is-current')} aria-current={c.id === cat?.id ? 'true' : undefined} onClick={() => setCur(c.id)}>
          <span className="lds-fpanel__dot" data-on={n > 0 || undefined} aria-hidden />{c.label}{n > 0 && <span className="lds-visually-hidden">, {n} selected</span>}
        </button>; })}
    </div>;
  };
  const total = Object.values(draft).reduce((s, v) => s + v.length, 0);
  return (
    <SidePanel open={open} onClose={onClose} title={title} inline={inline} size="md" bodyPadding="none"
      footer={<>
        <span style={{ marginRight: 'auto' }}><Button hierarchy="link-gray" onClick={() => setDraft({})} disabled={!total}>Reset all filters</Button></span>
        {matchLabel && <span className="lds-fpanel__match" aria-live="polite">{matchLabel(draft)}</span>}
        <Button hierarchy="secondary-gray" onClick={onClose}>Cancel</Button>
        <Button onClick={() => { onApply(draft); onClose(); }}>Apply all filters</Button>
      </>}>
      <div className="lds-fpanel">
        <nav className="lds-fpanel__rail" aria-label="Filter categories">
          <TextField isSearch size="sm" aria-label="Search filters" placeholder="Search filters" value={railQ} onChange={setRailQ} />
          {rail('favorites', 'Favorites')}
          {rail('all', 'All filters')}
        </nav>
        {cat && <section className="lds-fpanel__options" aria-label={cat.label}>
          <div className="lds-fpanel__head"><span className="lds-fpanel__count">{picked.length} selected</span>
            <Button hierarchy="link-color" size="sm" onClick={() => set([])} disabled={!picked.length}>Reset</Button></div>
          {cat.options.length > 5 && <TextField isSearch size="sm" aria-label={cat.searchPlaceholder ?? `Search ${cat.label.toLowerCase()}`} placeholder={cat.searchPlaceholder ?? `Search ${cat.label.toLowerCase()}`} value={optQ} onChange={setOptQ} />}
          <div className="lds-fpanel__list">
            {shown.length > 1 && <div className="lds-fpanel__opt is-all"><Checkbox label="Select all" checked={allOn} indeterminate={!allOn && someOn}
              onChange={() => set(allOn ? picked.filter(v => !shown.some(o => o.value === v)) : Array.from(new Set([...picked, ...shown.map(o => o.value)])))} /></div>}
            {shown.map(o => <div key={o.value} className="lds-fpanel__opt"><Checkbox label={o.label} description={o.description} checked={picked.includes(o.value)} onChange={() => toggle(o.value)} /></div>)}
            {!shown.length && <p className="lds-fpanel__empty"><Icon name="search" size={16} /> No {cat.label.toLowerCase()} match “{optQ}”.</p>}
          </div>
        </section>}
      </div>
    </SidePanel>
  );
}
