import React from 'react';
import Chip from '@mui/material/Chip';
import MuiAvatar from '@mui/material/Avatar';
import { cx } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';

export type BadgeColor = 'neutral' | 'information' | 'success' | 'warning' | 'danger' | 'discovery' | 'blue-light' | 'indigo' | 'pink' | 'orange' | 'gray-blue';
export type BadgeVariant = 'subtle' | 'outline' | 'bold' | 'modern';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  /** Text or a count. Counts of 1–3 characters on a pill render as a circle. */
  children?: React.ReactNode;
  /**
   * Status colours carry meaning: success, warning, danger (errors only), information, discovery (overridden or unusual), neutral.
   * Categorical colours (blue-light, indigo, pink, orange, gray-blue) label categories such as earning types; they carry no status.
   */
  color?: BadgeColor;
  /** subtle: tinted fill and border (default) · outline: border only · bold: solid fill (counts, alerts) · modern: white with a coloured dot. */
  variant?: BadgeVariant;
  /** pill: fully rounded · square: 0.375rem corners. */
  shape?: 'pill' | 'square';
  /** sm 0.75rem text · md 0.875rem · lg 0.875rem with more padding. */
  size?: BadgeSize;
  /** Leading status dot. modern always shows one. */
  dot?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  /** A person's avatar before the text. */
  avatar?: { name: string; src?: string };
  /** Icon-only badge (pass icon in leadingIcon and a label). */
  iconOnly?: boolean;
  /** Shows an X that calls this (removable filters, selected values). */
  onRemove?: () => void;
  /** Numeric children above max show as "99+". */
  max?: number;
  /** Accessible text: what a count or an icon-only badge means ("3 blockers"). */
  label?: string;
  className?: string;
}

/**
 * Badge (MUI Chip): statuses, counts, categories and removable values in one component, following Figma LDS Badges
 * (Pill color, Pill outline, Badge color, Badge modern) plus the bold count fill used across the product.
 */
export function Badge({ children, color = 'neutral', variant = 'subtle', shape = 'pill', size = 'md', dot, leadingIcon, trailingIcon, avatar, iconOnly, onRemove, max = 99, label, className }: BadgeProps) {
  let text = children;
  if (typeof children === 'number' || (typeof children === 'string' && /^\d+$/.test(children))) { const n = Number(children); text = n > max ? `${max}+` : String(n); }
  const isCount = !iconOnly && !dot && !leadingIcon && !trailingIcon && !avatar && !onRemove && typeof text === 'string' && text.length <= 3;
  const showDot = dot || variant === 'modern';
  const icon = iconOnly && leadingIcon ? <Icon name={leadingIcon} size={12} /> : avatar ? undefined : leadingIcon ? <Icon name={leadingIcon} size={12} /> : showDot ? <span className="lds-badge-dot" aria-hidden /> : undefined;
  return (
    <Chip component="span" className={cx('lds-badge', className)}
      data-lds-color={color} data-lds-variant={variant} data-lds-shape={shape} data-lds-size={size}
      data-lds-count={isCount ? 'true' : undefined} data-lds-icon-only={iconOnly ? 'true' : undefined} data-lds-close={onRemove ? 'true' : undefined}
      icon={icon} avatar={avatar ? <MuiAvatar src={avatar.src} alt={avatar.name}>{avatar.name.slice(0, 1)}</MuiAvatar> : undefined}
      aria-label={label} role={label ? 'img' : undefined}
      label={iconOnly ? undefined : <>{text}{trailingIcon && <Icon name={trailingIcon} size={12} style={{ marginLeft: 'var(--lds-space-050)', verticalAlign: 'calc(var(--lds-space-0125) * -1)', color: 'var(--b-dot)' }} />}</>}
      onDelete={onRemove} deleteIcon={onRemove ? <Icon name="x" size={12} label={`Remove ${typeof text === "string" ? text : ""}`.trim()} /> : undefined} />
  );
}

export const STATUS: Record<string, { label: string; color: BadgeColor }> = {
  draft: { label: 'Draft', color: 'neutral' }, 'in-review': { label: 'In review', color: 'information' }, approved: { label: 'Approved', color: 'success' },
  submitted: { label: 'Submitted', color: 'information' }, processing: { label: 'Processing', color: 'information' }, paid: { label: 'Paid', color: 'success' },
  failed: { label: 'Failed', color: 'danger' }, cancelled: { label: 'Cancelled', color: 'neutral' },
  'clocked-in': { label: 'Clocked in', color: 'success' }, 'on-break': { label: 'On break', color: 'warning' }, 'clocked-out': { label: 'Clocked out', color: 'neutral' },
  pending: { label: 'Pending', color: 'warning' }, signed: { label: 'Signed', color: 'information' }, rejected: { label: 'Rejected', color: 'warning' },
  'to-payroll': { label: 'To payroll', color: 'information' }, vacation: { label: 'Vacation', color: 'discovery' }, 'sick-leave': { label: 'Sick leave', color: 'discovery' },
  personal: { label: 'Personal', color: 'discovery' }, upcoming: { label: 'Upcoming', color: 'information' }, active: { label: 'Active', color: 'success' }, ended: { label: 'Ended', color: 'neutral' },
  different: { label: 'Different', color: 'discovery' }, revoked: { label: 'Revoked', color: 'neutral' },
  'ready-to-submit': { label: 'Ready to submit', color: 'discovery' }, blocked: { label: 'Blocked', color: 'danger' }, 'partially-pushed': { label: 'Partially pushed', color: 'warning' },
};

/** The standard Lumber status vocabulary: the same status always has the same colour. */
export function StatusBadge({ status, size = 'md' }: { status: keyof typeof STATUS | string; size?: BadgeSize }) {
  const s = STATUS[status] || { label: status, color: 'neutral' as BadgeColor };
  return <Badge color={s.color} size={size} dot>{s.label}</Badge>;
}
