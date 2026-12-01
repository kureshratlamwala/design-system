import React from 'react';
import { cx } from '../../lib/utils';
import { FeaturedIcon } from '../featured-icon/FeaturedIcon';
import type { IconName } from '../icon/Icon';

export interface EmptyStateProps {
  /** What is empty, in plain words ("No resolved items"). */
  title: string;
  /** What to do next. */
  description?: React.ReactNode;
  /** One or two buttons (Figma: secondary + primary). */
  action?: React.ReactNode;
  align?: 'center' | 'start';
  /** plain: text only, inside a table or list. boxed: dashed box with a featured icon, for an empty section or panel. */
  appearance?: 'plain' | 'boxed';
  /** Featured icon (boxed only). */
  icon?: IconName;
  /** false inside containers whose role forbids a live region (the DataTable grid announces its own row count). */
  live?: boolean;
}
/** Empty state (custom; Figma "Empty states"): says what is empty and what to do next. */
export function EmptyState({ title, description, action, align = 'center', appearance = 'plain', icon = 'file-06' as IconName, live = true }: EmptyStateProps) {
  return (
    <div className={cx('lds-empty', align === 'center' ? 'is-center' : 'is-start', appearance === 'boxed' && 'is-boxed')} role={live ? 'status' : undefined}>
      {appearance === 'boxed' && <span className="lds-empty__icon"><FeaturedIcon icon={icon} tone="brand" variant="tile" /></span>}
      <div className="lds-empty__title">{title}</div>
      {description && <div className="lds-empty__desc">{description}</div>}
      {action && <div className="lds-empty__action">{action}</div>}
    </div>
  );
}
