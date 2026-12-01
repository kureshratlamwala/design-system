import React from 'react';
import Switch from '@mui/material/Switch';
import { cx, useControllable, useId } from '../../lib/utils';
import './toggle.css';

export interface ToggleProps {
  label?: React.ReactNode;
  description?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** sm 36×20 (default) · md 44×24 (Figma LDS Toggles). */
  size?: 'sm' | 'md';
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
  /** Label on the left with the switch pushed right (settings rows). */
  labelPosition?: 'right' | 'left';
  'aria-label'?: string;
}

/** Toggle (MUI Switch): an immediate on/off setting. */
export function Toggle({ label, description, checked, defaultChecked = false, onChange, disabled, size = 'sm', labelPosition = 'right', 'aria-label': ariaLabel, forceState }: ToggleProps) {
  const [on, set] = useControllable(checked, defaultChecked, onChange);
  const id = useId('sw');
  const sw = <Switch id={id} checked={on} disabled={disabled} size={size === 'sm' ? 'small' : 'medium'} data-lds-state={forceState} onChange={(_, v) => set(v)}
    slotProps={{ input: { role: 'switch', 'aria-label': label ? undefined : ariaLabel } as React.InputHTMLAttributes<HTMLInputElement> }} />;
  if (!label) return sw;
  return (
    <label htmlFor={id} className={cx('lds-toggle', labelPosition === 'left' && 'lds-toggle--label-left', disabled && 'is-disabled')}>
      {sw}
      <span className="lds-toggle__text"><span className="lds-toggle__label">{label}</span>{description && <span className="lds-toggle__desc">{description}</span>}</span>
    </label>
  );
}
