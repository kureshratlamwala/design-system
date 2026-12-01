import React, { useState } from 'react';
import dayjs from 'dayjs';
import { DesktopDateTimePicker } from '@mui/x-date-pickers/DesktopDateTimePicker';
import { DesktopTimeRangePicker } from '@mui/x-date-pickers-pro/DesktopTimeRangePicker';
import { DesktopDateTimeRangePicker } from '@mui/x-date-pickers-pro/DesktopDateTimeRangePicker';
import { useControllable, useId } from '../../lib/utils';
import { formatDate, formatTime } from '../../lib/format';
import { Field } from '../field/Field';
import type { FieldSize } from '../text-field/TextField';
import { TriggerCtx, TriggerField } from './trigger';

interface Base {
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  size?: FieldSize;
  /** Minutes between time options. */
  step?: 5 | 10 | 15 | 30 | 60;
  /** Shown after times, e.g. "PT". */
  timeZoneLabel?: string;
  'aria-label'?: string;
  id?: string;
  className?: string;
  defaultOpen?: boolean;
  forceState?: 'hover' | 'focus';
}
const ISO = 'YYYY-MM-DDTHH:mm';
const toDT = (v?: string | null) => (v ? dayjs(v) : null);
const toT = (v?: string | null) => (v ? dayjs(`2000-01-01T${v}`) : null);
const showDT = (v: string, tz?: string) => `${formatDate(v.slice(0, 10), { year: true })}, ${formatTime(dayjs(v).toDate(), tz)}`;
const ctxFor = (tid: string, display: string, placeholder: string, size: FieldSize, error: string | undefined, helperText: string | undefined, p: Base, icon: 'calendar' | 'clock') => ({
  id: tid, display, placeholder, size, error: !!error, icon, forceState: p.forceState, describedBy: error || helperText ? `${tid}-msg` : undefined, ariaLabel: !p.label ? p['aria-label'] : undefined, required: p.required });

export interface DateTimePickerProps extends Base {
  /** Local date and time "YYYY-MM-DDTHH:mm". */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
}
/** Date-time picker (MUI X DesktopDateTimePicker): one moment, such as a pay run's submission deadline or a scheduled export. */
export function DateTimePicker({ value, defaultValue = null, onChange, placeholder = 'Select date and time', step = 15, size = 'md', ...p }: DateTimePickerProps) {
  const auto = useId('dtp'); const tid = p.id || auto; const [v, set] = useControllable<string | null>(value, defaultValue); const [open, setOpen] = useState(!!p.defaultOpen);
  return <Field label={p.label} htmlFor={tid} required={p.required} helperText={p.helperText} error={p.error} disabled={p.disabled} className={p.className} helperId={`${tid}-msg`}>
    <TriggerCtx.Provider value={ctxFor(tid, v ? showDT(v, p.timeZoneLabel) : '', placeholder, size, p.error, p.helperText, p, 'calendar')}>
      <DesktopDateTimePicker value={toDT(v)} onChange={d => { if (d && d.isValid()) { const iso = d.format(ISO); set(iso); onChange?.(iso); } }} timeSteps={{ minutes: step }} ampm
        disabled={p.disabled} open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} slots={{ field: TriggerField as never }} slotProps={{ popper: { placement: 'bottom-start' } }} />
    </TriggerCtx.Provider>
  </Field>;
}

export interface TimeRangePickerProps extends Base {
  /** ["HH:mm", "HH:mm"]. */
  value?: [string | null, string | null];
  defaultValue?: [string | null, string | null];
  onChange?: (range: [string, string]) => void;
}
/** Time range picker (MUI X Pro DesktopTimeRangePicker): shift hours, meal breaks, cut-off windows. */
export function TimeRangePicker({ value, defaultValue = [null, null], onChange, placeholder = 'Select times', step = 15, size = 'md', ...p }: TimeRangePickerProps) {
  const auto = useId('trp'); const tid = p.id || auto; const [v, set] = useControllable<[string | null, string | null]>(value, defaultValue); const [open, setOpen] = useState(!!p.defaultOpen);
  const a = toT(v[0]), b = toT(v[1]);
  return <Field label={p.label} htmlFor={tid} required={p.required} helperText={p.helperText} error={p.error} disabled={p.disabled} className={p.className} helperId={`${tid}-msg`}>
    <TriggerCtx.Provider value={ctxFor(tid, a && b ? `${formatTime(a.toDate())} – ${formatTime(b.toDate(), p.timeZoneLabel)}` : '', placeholder, size, p.error, p.helperText, p, 'clock')}>
      <DesktopTimeRangePicker value={[a, b]} onChange={r => { const [x, y] = r; if (x?.isValid() && y?.isValid()) { const next: [string, string] = [x.format('HH:mm'), y.format('HH:mm')]; set(next); onChange?.(next); } }}
        timeSteps={{ minutes: step }} ampm disabled={p.disabled} open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)}
        slots={{ field: TriggerField as never }} slotProps={{ popper: { placement: 'bottom-start' } }} />
    </TriggerCtx.Provider>
  </Field>;
}

export interface DateTimeRangePickerProps extends Base {
  /** ["YYYY-MM-DDTHH:mm", "YYYY-MM-DDTHH:mm"]. */
  value?: [string | null, string | null];
  defaultValue?: [string | null, string | null];
  onChange?: (range: [string, string]) => void;
}
/** Date-time range picker (MUI X Pro DesktopDateTimeRangePicker): blackout windows, maintenance windows, overnight shifts. */
export function DateTimeRangePicker({ value, defaultValue = [null, null], onChange, placeholder = 'Select start and end', step = 15, size = 'md', ...p }: DateTimeRangePickerProps) {
  const auto = useId('dtrp'); const tid = p.id || auto; const [v, set] = useControllable<[string | null, string | null]>(value, defaultValue); const [open, setOpen] = useState(!!p.defaultOpen);
  return <Field label={p.label} htmlFor={tid} required={p.required} helperText={p.helperText} error={p.error} disabled={p.disabled} className={p.className} helperId={`${tid}-msg`}>
    <TriggerCtx.Provider value={ctxFor(tid, v[0] && v[1] ? `${showDT(v[0])} – ${showDT(v[1], p.timeZoneLabel)}` : '', placeholder, size, p.error, p.helperText, p, 'calendar')}>
      <DesktopDateTimeRangePicker value={[toDT(v[0]), toDT(v[1])]} onChange={r => { const [x, y] = r; if (x?.isValid() && y?.isValid()) { const next: [string, string] = [x.format(ISO), y.format(ISO)]; set(next); onChange?.(next); } }}
        timeSteps={{ minutes: step }} ampm disabled={p.disabled} open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)}
        slots={{ field: TriggerField as never }} slotProps={{ popper: { placement: 'bottom-start' } }} />
    </TriggerCtx.Provider>
  </Field>;
}
