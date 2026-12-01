import React from 'react';
import { NumberField as BaseNumberField } from '@base-ui/react/number-field';
import { Field } from '../field/Field';
import { Icon } from '../icon/Icon';
import { cx, useId } from '../../lib/utils';
import { useDefaultSize } from '../../lib/density';
import type { FieldSize } from '../text-field/TextField';

export interface NumberFieldProps {
  label?: string;
  value?: number | null;
  defaultValue?: number;
  /** Fires as people type or step; null when the field is empty. */
  onChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** Arrow keys and the buttons move by step; Shift moves by 10 steps. */
  step?: number;
  /** How the value reads: currency ($1,250.00), hours (8.5 hr), percent (4%) or a plain number. */
  format?: 'number' | 'currency' | 'hours' | 'percent';
  /** Decimal places shown (default: 2 for currency, up to 2 otherwise). */
  decimals?: number;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** Hide the − and + buttons (keys still step). */
  hideSteppers?: boolean;
  size?: FieldSize;
  name?: string;
  id?: string;
  'aria-label'?: string;
}

const FORMAT: Record<NonNullable<NumberFieldProps['format']>, (d?: number) => Intl.NumberFormatOptions> = {
  number: d => ({ maximumFractionDigits: d ?? 2, minimumFractionDigits: d }),
  currency: d => ({ style: 'currency', currency: 'USD', minimumFractionDigits: d ?? 2, maximumFractionDigits: d ?? 2 }),
  hours: d => ({ style: 'unit', unit: 'hour', unitDisplay: 'short', maximumFractionDigits: d ?? 2, minimumFractionDigits: d }),
  percent: d => ({ style: 'unit', unit: 'percent', maximumFractionDigits: d ?? 2, minimumFractionDigits: d }),
};

/** Number field (Base UI NumberField, MUI's v9 recipe): typed numbers with min, max, step, steppers and locale formatting (rates, hours, amounts). */
export function NumberField({ label, value, defaultValue, onChange, min, max, step = 1, format = 'number', decimals, helperText, error, required, disabled, readOnly, hideSteppers, size: sizeProp, name, id, ...p }: NumberFieldProps) {
  const auto = useId('nf'); const tid = id || auto; const helpId = `${tid}-msg`;
  const size = useDefaultSize<FieldSize>(sizeProp, 'md', 'sm');
  return (
    <Field label={label} htmlFor={tid} required={required} helperText={helperText} error={error} disabled={disabled} helperId={helpId}>
      <BaseNumberField.Root id={tid} value={value} defaultValue={defaultValue} onValueChange={v => onChange?.(v)} min={min} max={max} step={step} largeStep={step * 10}
        format={FORMAT[format](decimals)} locale="en-US" disabled={disabled} readOnly={readOnly} required={required} name={name}>
        <BaseNumberField.Group className={cx('lds-numfield', error && 'is-error', disabled && 'is-disabled', readOnly && 'is-readonly')} data-lds-size={size}>
          <BaseNumberField.Input className="lds-numfield__input" aria-label={label ? undefined : p['aria-label']} aria-invalid={!!error || undefined} aria-describedby={error || helperText ? helpId : undefined} />
          {!hideSteppers && !readOnly && <span className="lds-numfield__steps">
            <BaseNumberField.Decrement className="lds-numfield__step" aria-label="Decrease"><Icon name="minus" size={16} /></BaseNumberField.Decrement>
            <BaseNumberField.Increment className="lds-numfield__step" aria-label="Increase"><Icon name="plus" size={16} /></BaseNumberField.Increment>
          </span>}
        </BaseNumberField.Group>
      </BaseNumberField.Root>
    </Field>
  );
}
