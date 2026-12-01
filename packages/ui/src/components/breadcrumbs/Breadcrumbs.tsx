import React from 'react';
import MuiBreadcrumbs from '@mui/material/Breadcrumbs';
import { Icon, IconName } from '../icon/Icon';

export interface Crumb {
  label: string;
  href?: string;
  onClick?: () => void;
  /** Icon before the label; with iconOnly the label becomes the accessible name (Figma home crumb). */
  icon?: IconName;
  iconOnly?: boolean;
}
export interface BreadcrumbsProps {
  items: Crumb[];
  /** chevron (default) or slash (Figma). */
  separator?: 'chevron' | 'slash';
  /** Collapse the middle into "…" beyond this many crumbs. */
  maxItems?: number;
  /** Docs and tests only: forced state on the first crumb. */
  forceState?: 'hover' | 'focus';
}

/** Breadcrumbs (MUI Breadcrumbs): where this page sits (Union › CAKCA Work › New benefit). The last crumb is the current page. */
export function Breadcrumbs({ items, separator = 'chevron', maxItems = 6, forceState }: BreadcrumbsProps) {
  return (
    <MuiBreadcrumbs aria-label="Breadcrumb" maxItems={maxItems} itemsBeforeCollapse={1} itemsAfterCollapse={2}
      separator={separator === 'slash' ? <span aria-hidden>/</span> : <Icon name="chevron-right" size={16} />}>
      {items.map((c, i) => {
        const last = i === items.length - 1;
        const inner = <>{c.icon && <Icon name={c.icon} size={16} />}{!c.iconOnly && c.label}</>;
        if (last) return <span key={i} aria-current="page" className="lds-crumb--current">{inner}</span>;
        const common = { className: 'lds-crumb', 'aria-label': c.iconOnly ? c.label : undefined, 'data-lds-state': i === 0 ? forceState : undefined };
        return c.href ? <a key={i} href={c.href} onClick={c.onClick} {...common}>{inner}</a> : <button key={i} type="button" onClick={c.onClick} {...common}>{inner}</button>;
      })}
    </MuiBreadcrumbs>
  );
}
