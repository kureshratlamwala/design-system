import React from 'react';
import MuiRadio from '@mui/material/Radio';
import MuiRadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import { cx, useControllable, useId } from '../../lib/utils';
import './radio.css';

export interface RadioOption { value: string; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean; }
export interface RadioGroupProps {
  /** Group label, read as the fieldset legend. */
  label?: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  orientation?: 'vertical' | 'horizontal';
  /** card: bordered option cards for choices that need a description. */
  variant?: 'default' | 'card';
  error?: string;
  required?: boolean;
  /** sm 1rem (default) · md 1.25rem. */
  size?: 'sm' | 'md';
  /** Docs and tests only: force a state on every radio. */
  forceState?: 'hover' | 'focus';
  disabled?: boolean;
}

const Dot = () => <span className="lds-rdo" aria-hidden />;

/** Radio group (MUI RadioGroup + Radio): 1rem radios with a 0.375rem dot; card variant for described choices. */
export function RadioGroup({ label, options, value, defaultValue = '', onChange, name, orientation = 'vertical', variant = 'default', error, required, size = 'sm', forceState, disabled }: RadioGroupProps) {
  const [cur, set] = useControllable(value, defaultValue, onChange);
  const autoName = useId('rg'); const lid = useId('rgl');
  return (
    <fieldset className={cx('lds-radio-group', `lds-radio-group--${variant}`)} aria-invalid={!!error || undefined}>
      {label && <legend id={lid} className="lds-radio-group__legend">{label}{required && <span className="lds-radio-group__req" aria-hidden>*</span>}</legend>}
      <MuiRadioGroup name={name || autoName} value={cur} row={orientation === 'horizontal'} onChange={(_, v) => set(v)} className="lds-radio-group__items">
        {options.map(o => (
          <FormControlLabel key={o.value} value={o.value} disabled={disabled || o.disabled} className={cx('lds-radio', cur === o.value && 'is-checked')}
            control={<MuiRadio icon={<Dot />} checkedIcon={<Dot />} data-lds-size={size} data-lds-state={forceState} />}
            label={<span className="lds-radio__text"><span>{o.label}</span>{o.description && <span className="lds-radio__desc">{o.description}</span>}</span>} />
        ))}
      </MuiRadioGroup>
      {error && <div className="lds-radio-group__error" role="alert">{error}</div>}
    </fieldset>
  );
}
