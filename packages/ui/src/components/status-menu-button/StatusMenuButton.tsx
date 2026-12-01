import React from 'react';
import { Icon } from '../icon/Icon';
import { DropdownMenu } from '../dropdown-menu/DropdownMenu';
import type { StatusTone } from '../status-dot/StatusDot';

export interface StatusOption { value: string; label: string; tone: StatusTone; disabled?: boolean }
export interface StatusMenuButtonProps {
  value: string;
  options: StatusOption[];
  onChange: (value: string) => void;
  /** What the status belongs to, for the accessible name ("Employee status"). */
  label: string;
  disabled?: boolean;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}
const tone = (t: StatusTone) => `var(--lds-color-icon-${t === 'neutral' ? 'subtlest' : t})`;

/** Status menu button (product, NEW): a status pill (dot + label + chevron) that changes the status from a menu ("Enabled ▾"). */
export function StatusMenuButton({ value, options, onChange, label, disabled, forceState }: StatusMenuButtonProps) {
  const cur = options.find(o => o.value === value) ?? options[0];
  return (
    <DropdownMenu label={label} align="start" items={options.map(o => ({ id: o.value, label: o.label, disabled: o.disabled, dot: o.tone, onSelect: () => onChange(o.value) }))}
      trigger={t => <button {...t} type="button" className="lds-status-btn" disabled={disabled} data-lds-state={forceState} aria-label={`${label}: ${cur.label}. Change`}>
        <span className="lds-status-btn__dot" style={{ background: tone(cur.tone) }} aria-hidden />{cur.label}<span className="lds-status-btn__chev" aria-hidden><Icon name="chevron-down" size={16} /></span>
      </button>} />
  );
}
