import React from 'react';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import { cx, useControllable } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import { Badge } from '../badge/Badge';
import type { StatusTone } from '../status-dot/StatusDot';

export interface SegmentItem {
  value: string;
  /** Visible text; for icon-only segments it is the accessible name. */
  label: string;
  icon?: IconName;
  /** Figma "Dot leading". */
  dot?: StatusTone;
  count?: number;
  /** Icon without visible text (needs icon). */
  iconOnly?: boolean;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  items: SegmentItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /**
   * neutral: grey track, white active segment: sub-views inside a tab (All / Blockers / Warnings).
   * bordered: connected buttons, tinted active (Figma "Button group"): date ranges, view switches in toolbars.
   * dark: dark active segment on white (onboarding and payment-method steps).
   */
  variant?: 'neutral' | 'bordered' | 'dark';
  /** sm 2.25rem (default) · md 2.5rem. */
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  /** Accessible name of the group. */
  label: string;
  /** Docs and tests only: forced state on the first unselected segment. */
  forceState?: 'hover' | 'focus';
}

const tone = (t: StatusTone) => `var(--lds-color-icon-${t === 'neutral' ? 'subtlest' : t})`;

/** Segmented control (MUI ToggleButtonGroup, exclusive): pick one view or filter from two to five options. */
export function SegmentedControl({ items, value, defaultValue, onChange, variant = 'neutral', size = 'sm', fullWidth, label, forceState }: SegmentedControlProps) {
  const [cur, set] = useControllable(value, defaultValue ?? items[0]?.value ?? '', onChange);
  const firstOther = items.find(i => i.value !== cur && !i.disabled)?.value;
  return (
    <ToggleButtonGroup exclusive value={cur} onChange={(_, v) => { if (v != null) set(v); }} aria-label={label}
      data-lds-variant={variant} data-lds-size={size} data-lds-full-width={fullWidth ? 'true' : undefined}>
      {items.map(s => (
        <ToggleButton key={s.value} value={s.value} disabled={s.disabled} aria-label={s.iconOnly ? s.label : undefined} title={s.iconOnly ? s.label : undefined}
          className={cx(s.iconOnly && 'lds-seg--icon')} data-lds-state={forceState && s.value === firstOther ? forceState : undefined}>
          {s.dot && <span className="lds-tag__dot" style={{ background: tone(s.dot), width: 'var(--lds-size-dot-small)', height: 'var(--lds-size-dot-small)' }} aria-hidden />}
          {s.icon && <Icon name={s.icon} size={16} />}
          {!s.iconOnly && s.label}
          {s.count != null && <Badge size="sm" shape="square" color={s.value === cur && variant !== 'dark' ? 'information' : 'neutral'}>{s.count}</Badge>}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
