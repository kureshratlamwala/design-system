import React from 'react';
import { LUMBER_LOGO } from './logo';
import { cx } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import { Badge } from '../badge/Badge';
import { DropdownMenu } from '../dropdown-menu/DropdownMenu';

export interface TopNavItem {
  id: string;
  label: string;
  /** Flyout items; the item itself then opens a menu instead of navigating. */
  children?: Array<{ id: string; label: string }>;
}
export interface TopNavAction { id: string; icon: IconName; label: string; onClick?: () => void; active?: boolean; count?: number }
export interface TopNavigationProps {
  /** <Logo /> */
  logo: React.ReactNode;
  items: TopNavItem[];
  activeId?: string;
  onNavigate?: (id: string) => void;
  /** Icon actions at the far right: notifications, then settings. */
  actions?: TopNavAction[];
  /** Fold the items into a menu button when the bar is narrower than sm 36rem · md 56rem (default) · lg 76rem. */
  collapseBelow?: 'sm' | 'md' | 'lg';
  /** Docs and tests only: forced state on the first item. */
  forceState?: 'hover' | 'focus';
}

/** Top navigation (custom header; product grey bar): logo, sections with flyouts, and icon actions. Sticky at the top of every page. */
export function TopNavigation({ logo, items, activeId, onNavigate, actions = [], collapseBelow = 'md', forceState }: TopNavigationProps) {
  const isActive = (it: TopNavItem) => it.id === activeId || !!it.children?.some(c => c.id === activeId);
  const flat = items.flatMap(it => it.children ? it.children.map((c, i) => ({ id: c.id, label: c.label, description: i === 0 ? it.label : undefined, divider: i === 0 })) : [{ id: it.id, label: it.label }]);
  return (
    <header className={cx('lds-topnav', `lds-topnav--collapse-${collapseBelow}`)}>
      <div className="lds-topnav__left">
        <div className="lds-topnav__menu">
          <DropdownMenu label="Navigation" align="start" items={flat.map(f => ({ ...f, onSelect: () => onNavigate?.(f.id) }))}
            trigger={t => <button {...t} type="button" className="lds-topnav__icon" aria-label="Menu"><Icon name="menu" size={20} /></button>} />
        </div>
        <div className="lds-topnav__logo">{logo}</div>
        <nav className="lds-topnav__nav" aria-label="Main">
          {items.map((it, i) => it.children
            ? <DropdownMenu key={it.id} label={it.label} align="start" items={it.children.map(c => ({ ...c, onSelect: () => onNavigate?.(c.id) }))}
                trigger={t => <button {...t} type="button" className={cx('lds-topnav__item', isActive(it) && 'is-active')} data-lds-state={i === 0 ? forceState : undefined}>{it.label}<Icon name="chevron-down" size={16} /></button>} />
            : <button key={it.id} type="button" className={cx('lds-topnav__item', isActive(it) && 'is-active')} aria-current={isActive(it) ? 'page' : undefined}
                data-lds-state={i === 0 ? forceState : undefined} onClick={() => onNavigate?.(it.id)}>{it.label}</button>)}
        </nav>
      </div>
      <div className="lds-topnav__right">
        {actions.map(a => (
          <button key={a.id} type="button" className={cx('lds-topnav__icon', a.active && 'is-active')} aria-label={a.count ? `${a.label}, ${a.count} new` : a.label} title={a.label} onClick={a.onClick}>
            <Icon name={a.icon} size={20} />
            {a.count ? <span className="lds-topnav__count"><Badge size="sm" variant="bold" color="danger" label={`${a.count} new`}>{a.count > 99 ? '99+' : a.count}</Badge></span> : null}
          </button>
        ))}
      </div>
    </header>
  );
}

export { LUMBER_LOGO } from './logo';
/** Lumber logo for the top bar: the real mark and wordmark from the product (1.875rem tall, as in every prototype). Pass src only for a co-branded logo. */
export function Logo({ src = LUMBER_LOGO, height = 1.875, label = 'Lumber' }: { src?: string; height?: number; label?: string }) {
  return <img className="lds-logo" src={src} alt={label} style={{ height: `${height}rem`, width: 'auto' }} />;
}
