import React, { useState } from 'react';
import dayjs from 'dayjs';
import { DesktopTimePicker } from '@mui/x-date-pickers/DesktopTimePicker';
import { useControllable, useId } from '../../lib/utils';
import { formatTime } from '../../lib/format';
import { Field } from '../field/Field';
import type { FieldSize } from '../text-field/TextField';
import { TriggerCtx, TriggerField } from '../date-picker/trigger';

export interface TimePickerProps {
  label?: string;
  /** 24-hour value "HH:mm". */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  /** Minutes between options. */
  step?: 5 | 10 | 15 | 30 | 60;
  /** Shown after the time, e.g. "PT". */
  timeZoneLabel?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  /** md 2.5rem (default) · sm 2.25rem. */
  size?: Exclude<FieldSize, 'lg'>;
  'aria-label'?: string;
  id?: string;
  className?: string;
  defaultOpen?: boolean;
  forceState?: 'hover' | 'focus';
}

const toTime = (v?: string | null) => (v ? dayjs(`2000-01-01T${v}`) : null);

/** Time picker (MUI X DesktopTimePicker): a field-styled button that opens one scrolling list of times at the chosen step. */
export function TimePicker({ label, value, defaultValue = null, onChange, step = 15, timeZoneLabel, placeholder = 'Select time', helperText, error, required, disabled, size = 'md',
  id, className, defaultOpen, forceState, ...p }: TimePickerProps) {
  const autoId = useId('tp'); const tid = id || autoId; const helpId = `${tid}-msg`;
  const [v, setV] = useControllable<string | null>(value, defaultValue);
  const [open, setOpen] = useState(!!defaultOpen);
  const t = toTime(v);
  return (
    <Field label={label} htmlFor={tid} required={required} helperText={helperText} error={error} disabled={disabled} className={className} helperId={helpId}>
      <TriggerCtx.Provider value={{ id: tid, display: t ? formatTime(t.toDate(), timeZoneLabel) : '', placeholder, size, error: !!error, icon: 'clock', forceState,
        describedBy: error || helperText ? helpId : undefined, ariaLabel: !label ? p['aria-label'] : undefined, required }}>
          <DesktopTimePicker value={t} onChange={d => { if (d && d.isValid()) { const hhmm = d.format('HH:mm'); setV(hhmm); onChange?.(hhmm); } }}
            timeSteps={{ minutes: step }} thresholdToRenderTimeInASingleColumn={1440} views={['hours', 'minutes']} ampm closeOnSelect
            disabled={disabled} open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} slots={{ field: TriggerField as never }} slotProps={{ popper: { placement: 'bottom-start' } }} />
      </TriggerCtx.Provider>
    </Field>
  );
}
