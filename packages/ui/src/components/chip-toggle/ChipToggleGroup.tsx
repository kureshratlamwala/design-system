import React from 'react';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import { useControllable } from '../../lib/utils';

export interface ChipToggleOption { value: string; label: string; disabled?: boolean }
export interface ChipToggleGroupProps {
  options: ChipToggleOption[];
  /** multiple: any number on (work days) · single: exactly one (Vacation days / Cash out). */
  multiple?: boolean;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Accessible name of the group ("Work days"). */
  label: string;
  disabled?: boolean;
}

/** Chip toggle group (MUI ToggleButtonGroup; product HOL chip buttons): choose days or options with chips that stay on. */
export function ChipToggleGroup({ options, multiple = true, value, defaultValue = [], onChange, label, disabled }: ChipToggleGroupProps) {
  const [v, set] = useControllable<string[]>(value, defaultValue, onChange);
  return (
    <ToggleButtonGroup className="lds-chiptoggle" aria-label={label} exclusive={!multiple} disabled={disabled}
      value={multiple ? v : v[0] ?? null} onChange={(_, next) => set(multiple ? (next as string[]) : next == null ? v : [next as string])}>
      {options.map(o => <ToggleButton key={o.value} value={o.value} disabled={o.disabled} className="lds-chiptoggle__chip">{o.label}</ToggleButton>)}
    </ToggleButtonGroup>
  );
}
