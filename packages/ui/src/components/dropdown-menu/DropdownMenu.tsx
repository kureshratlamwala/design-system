import React, { useId, useState } from 'react';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Popover from '@mui/material/Popover';
import { cx } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import { Avatar } from '../avatar/Avatar';
import type { StatusTone } from '../status-dot/StatusDot';

export interface DropdownItem {
  id: string;
  label: string;
  /** Second line in grey ("Locks the run for edits"). */
  description?: string;
  icon?: IconName;
  /** Keyboard shortcut shown on the right ("⌘K"). */
  shortcut?: string;
  /** Red text and icon: deletes or cancels something. */
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  /** Draws a divider above this item. */
  divider?: boolean;
  /** A status colour before the label (status menus). */
  dot?: StatusTone;
}
export interface TriggerProps { onClick: (e: React.MouseEvent<HTMLElement>) => void; 'aria-haspopup': 'menu'; 'aria-expanded': boolean; 'aria-controls'?: string; id: string }

export interface DropdownMenuProps {
  /** Renders the trigger; spread the props onto a Button or IconButton. */
  trigger: (props: TriggerProps) => React.ReactElement;
  items: DropdownItem[];
  /** Which edge of the trigger the menu lines up with. */
  align?: 'start' | 'end';
  /** Accessible name of the menu. */
  label?: string;
  /** Figma "Dropdown list header": who is signed in, above the items. */
  header?: { title: string; subtitle?: string; avatar?: { name: string; src?: string } };
  /** Docs only: render open. */
  defaultOpen?: boolean;
}

/** Dropdown menu (MUI Menu): actions behind a button ("More", "Export"). Not for choosing a value: use Select. */
export function DropdownMenu({ trigger, items, align = 'end', label = 'Actions', header, defaultOpen }: DropdownMenuProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null); const [auto, setAuto] = useState(!!defaultOpen);
  const id = useId(); const menuId = `${id}-menu`; const btnId = `${id}-btn`;
  const open = !!anchor || auto;
  const close = () => { setAnchor(null); setAuto(false); };
  return <>
    {trigger({ id: btnId, onClick: e => setAnchor(open ? null : e.currentTarget), 'aria-haspopup': 'menu', 'aria-expanded': open, 'aria-controls': open ? menuId : undefined })}
    {/* Popover + MenuList (not Menu) so the header sits outside role="menu", which may only contain menu items. */}
    <Popover open={open} anchorEl={anchor ?? (auto ? () => document.getElementById(btnId)! : null)} onClose={close}
      anchorOrigin={{ vertical: 'bottom', horizontal: align === 'end' ? 'right' : 'left' }} transformOrigin={{ vertical: 'top', horizontal: align === 'end' ? 'right' : 'left' }}
      slotProps={{ paper: { className: 'lds-menu-paper' } }}>
      {header && <div className="lds-menu-header">{header.avatar && <Avatar name={header.avatar.name} src={header.avatar.src} size="md" />}<div><div className="lds-menu-header__title">{header.title}</div>{header.subtitle && <div className="lds-menu-header__sub">{header.subtitle}</div>}</div></div>}
      <MenuList id={menuId} aria-label={label} autoFocusItem={open} className="lds-menu-list" onKeyDown={e => { if (e.key === 'Tab') close(); }}>
      {items.flatMap(it => [
        it.divider ? <Divider key={`${it.id}-div`} component="li" role="separator" /> : null,
        <MenuItem key={it.id} disabled={it.disabled} className={cx(it.destructive && 'is-destructive')} onClick={() => { close(); it.onSelect?.(); }}>
          {it.icon && <Icon name={it.icon} size={16} />}
          {it.dot && <span className="lds-menu__dot" style={{ background: `var(--lds-color-icon-${it.dot === 'neutral' ? 'subtlest' : it.dot})` }} aria-hidden />}
          <span>{it.label}{it.description && <span className="lds-menu__desc">{it.description}</span>}</span>
          {it.shortcut && <span className="lds-menu__shortcut">{it.shortcut}</span>}
        </MenuItem>,
      ].filter(Boolean))}
      </MenuList>
    </Popover>
  </>;
}

export interface PopupProps {
  trigger: (p: { onClick: (e: React.MouseEvent<HTMLElement>) => void; 'aria-expanded': boolean; 'aria-haspopup': 'dialog' }) => React.ReactElement;
  /** Content, or a function that receives close() for Apply buttons. */
  children: React.ReactNode | ((close: () => void) => React.ReactNode);
  align?: 'start' | 'end';
  /** Width in rem. */
  width?: number;
  /** Heading and accessible name. */
  title?: string;
}
/** Popup (MUI Popover): a small floating panel for a filter or a quick form. Floats above content; never pushes layout. */
export function Popup({ trigger, children, align = 'start', width = 20, title }: PopupProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null); const close = () => setAnchor(null);
  return <>
    {trigger({ onClick: e => setAnchor(anchor ? null : e.currentTarget), 'aria-expanded': !!anchor, 'aria-haspopup': 'dialog' })}
    <Popover open={!!anchor} anchorEl={anchor} onClose={close} anchorOrigin={{ vertical: 'bottom', horizontal: align === 'end' ? 'right' : 'left' }}
      transformOrigin={{ vertical: 'top', horizontal: align === 'end' ? 'right' : 'left' }}
      slotProps={{ paper: { role: 'dialog', 'aria-label': title, style: { width: `${width}rem`, padding: 'var(--lds-space-200)' } } }}>
      {title && <div className="lds-menu-header__title" style={{ marginBottom: 'var(--lds-space-150)' }}>{title}</div>}
      {typeof children === 'function' ? (children as (c: () => void) => React.ReactNode)(close) : children}
    </Popover>
  </>;
}
