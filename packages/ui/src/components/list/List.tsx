import React from 'react';
import MuiList from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import { Avatar } from '../avatar/Avatar';
import { Icon, type IconName } from '../icon/Icon';
import { cx, useControllable } from '../../lib/utils';

export interface ListRow {
  id: string;
  primary: React.ReactNode;
  secondary?: React.ReactNode;
  /** Leading avatar (people) or icon (files, actions). */
  avatar?: { name: string; src?: string };
  icon?: IconName;
  /** Right side: amount, date, badge. */
  meta?: React.ReactNode;
  /** Right-most actions (icon buttons). */
  actions?: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}
export interface ListProps {
  items: ListRow[];
  /** Accessible name ("Files", "Workers"). */
  label: string;
  /** single / multiple: rows are selectable (selected rows tint; multiple adds checkboxes). */
  selectable?: 'single' | 'multiple';
  selected?: string[];
  defaultSelected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** Borders between rows inside a bordered box (default) or plain rows. */
  appearance?: 'boxed' | 'plain';
  /** sm: 2.5rem rows · md: 3.5rem (default). */
  size?: 'sm' | 'md';
  empty?: React.ReactNode;
}

const Check = ({ on }: { on: boolean }) => <span className="lds-cbx" aria-hidden>{on && <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg>}</span>;

/** List (MUI List): rows of people, files or actions with an avatar or icon, two lines, meta and actions. Selectable as a listbox. */
export function List({ items, label, selectable, selected, defaultSelected = [], onSelectionChange, appearance = 'boxed', size = 'md', empty }: ListProps) {
  const [sel, set] = useControllable<string[]>(selected, defaultSelected, onSelectionChange);
  const toggle = (id: string) => set(selectable === 'single' ? [id] : sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]);
  if (!items.length && empty) return <div className={cx('lds-list', 'is-empty')} data-lds-appearance={appearance}>{empty}</div>;
  return (
    // Selectable rows are checkboxes (multiple) or radios (single) in a labelled list, so rows can also carry action buttons
    // (a listbox may only contain options).
    <MuiList className="lds-list" data-lds-appearance={appearance} data-lds-size={size} aria-label={label} disablePadding>
      {items.map(it => {
        const on = sel.includes(it.id);
        const body = <>
          {selectable === 'multiple' && <Check on={on} />}
          {it.avatar ? <Avatar name={it.avatar.name} src={it.avatar.src} size="sm" /> : it.icon ? <span className="lds-list__icon"><Icon name={it.icon} size={20} /></span> : null}
          <span className="lds-list__text"><span className="lds-list__primary">{it.primary}</span>{it.secondary && <span className="lds-list__secondary">{it.secondary}</span>}</span>
          {it.meta && <span className="lds-list__meta">{it.meta}</span>}
        </>;
        const interactive = selectable || it.onClick;
        return <ListItem key={it.id} disablePadding className="lds-list__row"
          secondaryAction={it.actions ? <span className="lds-list__actions">{it.actions}</span> : undefined}>
          {interactive
            ? <ListItemButton className={cx('lds-list__btn', on && 'is-selected')} selected={on} disabled={it.disabled} role={selectable ? (selectable === 'single' ? 'radio' : 'checkbox') : undefined} aria-checked={selectable ? on : undefined}
                onClick={() => { if (selectable) toggle(it.id); it.onClick?.(); }} disableRipple>{body}</ListItemButton>
            : <div className="lds-list__btn">{body}</div>}
        </ListItem>;
      })}
    </MuiList>
  );
}
