import React, { useState } from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import Collapse from '@mui/material/Collapse';
import { cx, useControllable, useId } from '../../lib/utils';
import { Icon } from '../icon/Icon';
import { SearchField } from '../text-field/TextField';

export interface SideNavItem { id: string; label: string; description?: string }
export interface SideNavSection {
  title?: string;
  items: SideNavItem[];
  /** The title becomes a toggle that shows and hides the items (reports groups). */
  collapsible?: boolean;
  defaultOpen?: boolean;
}
export interface SideNavigationProps {
  sections: SideNavSection[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** neutral: settings rail (grey active). brand: reports list (blue active with a left bar). */
  variant?: 'neutral' | 'brand';
  /** Search field that filters items (reports list). */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Rail with a right border and page padding (settings pages). */
  bordered?: boolean;
  /** Width in rem (default 15). */
  width?: number;
  /** Accessible name. */
  label?: string;
  /** Docs and tests only: forced state on the first unselected item. */
  forceState?: 'hover' | 'focus';
}

/** Side navigation (MUI List + Collapse): sections of a settings area or report list, with search and collapsible groups. */
export function SideNavigation({ sections, value, defaultValue, onChange, variant = 'neutral', searchable, searchPlaceholder = 'Search', bordered, width = 15, label = 'Section navigation', forceState }: SideNavigationProps) {
  const [cur, set] = useControllable(value, defaultValue ?? sections[0]?.items[0]?.id ?? '', onChange);
  const [q, setQ] = useState(''); const base = useId('sn');
  const [open, setOpen] = useState<Record<number, boolean>>(() => Object.fromEntries(sections.map((s, i) => [i, s.defaultOpen ?? true])));
  const match = (it: SideNavItem) => !q || it.label.toLowerCase().includes(q.toLowerCase());
  const firstOther = sections.flatMap(s => s.items).find(i => i.id !== cur)?.id;
  const any = sections.some(s => s.items.some(match));
  return (
    <nav className={cx('lds-sidenav', bordered && 'is-bordered')} data-lds-variant={variant} aria-label={label} style={{ '--sidenav-w': `${width}rem` } as React.CSSProperties}>
      {searchable && <SearchField aria-label={searchPlaceholder} placeholder={searchPlaceholder} value={q} onChange={setQ} size="sm" />}
      {sections.map((s, i) => {
        const items = s.items.filter(match); if (q && !items.length) return null;
        const isOpen = !!q || !s.collapsible || open[i]; const listId = `${base}-${i}`;
        const list = <List component="div" disablePadding id={listId} className="lds-sidenav__section" aria-label={s.title}>
          {items.map(it => (
            <ListItemButton key={it.id} className="lds-sidenav__item" selected={it.id === cur} aria-current={it.id === cur ? 'page' : undefined} disableRipple
              data-lds-state={it.id === firstOther ? forceState : undefined} onClick={() => set(it.id)}>
              <span>{it.label}</span>{it.description && <span className="lds-sidenav__desc">{it.description}</span>}
            </ListItemButton>))}
        </List>;
        return <div key={i}>
          {s.title && (s.collapsible
            ? <button type="button" className="lds-sidenav__title" aria-expanded={isOpen} aria-controls={listId} onClick={() => setOpen(o => ({ ...o, [i]: !o[i] }))}>{s.title}<span className="lds-sidenav__chev"><Icon name="chevron-down" size={20} /></span></button>
            : <div className="lds-sidenav__title">{s.title}</div>)}
          {s.collapsible ? <Collapse in={isOpen}>{list}</Collapse> : list}
        </div>;
      })}
      {!any && <div className="lds-sidenav__empty" role="status">No matches</div>}
    </nav>
  );
}
