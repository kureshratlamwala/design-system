import React from 'react';
import { cx } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import { Tooltip } from '../tooltip/Tooltip';
import { Badge } from '../badge/Badge';
import { Skeleton } from '../skeleton/Skeleton';
import { FeaturedIcon } from '../featured-icon/FeaturedIcon';

export interface MetricCardProps {
  label: string;
  /** Formatted value: use formatCurrency, formatHours or formatPercent. */
  value: React.ReactNode;
  /** Supporting line under the value ("before taxes and deductions"). */
  note?: React.ReactNode;
  /** Explains the metric in a tooltip on the info icon. */
  info?: string;
  /** Figma trend: change against a period ("12%", up, "vs last month"). Up is green unless upIsBad. */
  trend?: { value: string; direction: 'up' | 'down'; label?: string; upIsBad?: boolean };
  /** Figma featured icon above the label. */
  icon?: IconName;
  /** Breakdown chips under the value (REG 40.00, OT 6.50). */
  chips?: React.ReactNode;
  /** Figma footer link ("View report"). */
  footer?: React.ReactNode;
  /** dark: the one headline metric in a row (estimated gross pay). At most once per row. */
  appearance?: 'default' | 'dark';
  /** Makes the whole card a button that opens detail. */
  onClick?: () => void;
  isLoading?: boolean;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

/** Metric card (custom; Figma "Metrics"): one figure with its label, note and trend. Use MetricCardGroup for a row. */
export function MetricCard({ label, value, note, info, trend, icon, chips, footer, appearance = 'default', onClick, isLoading, forceState }: MetricCardProps) {
  const good = trend && (trend.direction === 'up') !== !!trend.upIsBad;
  const body = <>
    {icon && <FeaturedIcon icon={icon} tone="brand" variant="tile" />}
    <span className="lds-metric__label">{label}{info && <Tooltip content={info}><span className="lds-metric__info" tabIndex={0} role="img" aria-label={info}><Icon name="help-circle" size={16} /></span></Tooltip>}</span>
    {isLoading ? <Skeleton width="60%" height="1.8125rem" /> : <span className="lds-metric__value">{value}</span>}
    {(trend || note) && <span className="lds-metric__row">
      {trend && <Badge size="sm" color={good ? 'success' : 'danger'} leadingIcon={trend.direction === 'up' ? 'arrow-up' : 'arrow-down'} label={`${trend.direction === 'up' ? 'Up' : 'Down'} ${trend.value}`}>{trend.value}</Badge>}
      {(trend?.label || note) && <span className="lds-metric__note">{trend?.label ?? note}</span>}
    </span>}
    {trend?.label && note && <span className="lds-metric__note">{note}</span>}
    {chips && <span className="lds-metric__chips">{chips}</span>}
    {footer && <span className="lds-metric__footer">{footer}</span>}
  </>;
  const cls = cx('lds-metric', onClick && 'is-interactive');
  return onClick
    ? <button type="button" className={cls} data-lds-appearance={appearance} data-lds-state={forceState} onClick={onClick}>{body}</button>
    : <div className={cls} data-lds-appearance={appearance}>{body}</div>;
}

export interface MetricCardGroupProps {
  children: React.ReactNode;
  /** Narrowest a card may get before the row wraps. 13rem keeps a seven-figure amount on one line. */
  minCardWidth?: string;
  /** Accessible name for the group ("Payroll totals"). */
  label?: string;
}
/** A row of metric cards that wraps on narrow screens. */
export function MetricCardGroup({ children, minCardWidth = 'var(--lds-component-metric-min)', label }: MetricCardGroupProps) {
  return <div className="lds-metrics" role="group" aria-label={label} style={{ '--metric-min': minCardWidth } as React.CSSProperties}>{children}</div>;
}
