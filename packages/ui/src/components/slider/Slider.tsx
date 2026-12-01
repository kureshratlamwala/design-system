import React from 'react';
import MuiSlider from '@mui/material/Slider';
import { Field } from '../field/Field';
import { useControllable, useId } from '../../lib/utils';

export interface SliderProps {
  label: string;
  /** One value, or [from, to] for a range. */
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Labelled stops under the track (thresholds, tiers). */
  marks?: Array<{ value: number; label?: string }>;
  /** How values read in the bubble and the value text ("4%", "$25.00"). */
  format?: (value: number) => string;
  /** The current value to the right of the label (default on). */
  showValue?: boolean;
  helperText?: string;
  disabled?: boolean;
}

/** Slider (MUI Slider): pick a value or a range on a scale (accrual rate, overtime threshold, tier ranges). Pair with NumberField when exact entry matters. */
export function Slider({ label, value, defaultValue = 0, onChange, min = 0, max = 100, step = 1, marks, format = v => String(v), showValue = true, helperText, disabled }: SliderProps) {
  const [v, set] = useControllable<number | [number, number]>(value, defaultValue, onChange); const id = useId('sl');
  const text = Array.isArray(v) ? `${format(v[0])} – ${format(v[1])}` : format(v);
  return (
    <Field label={<span className="lds-slider__label"><span id={`${id}-l`}>{label}</span>{showValue && <span className="lds-slider__value" aria-hidden>{text}</span>}</span>} helperText={helperText} disabled={disabled}>
      <MuiSlider className="lds-slider" value={v} onChange={(_, n) => set(n as number | [number, number])} min={min} max={max} step={step} marks={marks} disabled={disabled}
        valueLabelDisplay="auto" valueLabelFormat={format} getAriaValueText={format} slotProps={{ input: { 'aria-labelledby': `${id}-l` } as object }} disableSwap />
    </Field>
  );
}
