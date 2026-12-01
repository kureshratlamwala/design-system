import React, { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { DesktopDateRangePicker } from '@mui/x-date-pickers-pro/DesktopDateRangePicker';
import { PickersShortcutsItem } from '@mui/x-date-pickers/PickersShortcuts';
import type { DateRange } from '@mui/x-date-pickers-pro/models';
import { useControllable, useId } from '../../lib/utils';
import { TriggerCtx, TriggerField } from './trigger';
import { formatDate, formatDateRange } from '../../lib/format';
import { Field } from '../field/Field';
import type { FieldSize } from '../text-field/TextField';

const ISO = 'YYYY-MM-DD';
const toDay = (iso?: string | null) => (iso ? dayjs(iso) : null);

interface PickerBase {
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  /** md 2.5rem (default) · sm 2.25rem · lg 3rem. */
  size?: FieldSize;
  /** Earliest and latest selectable dates (ISO "YYYY-MM-DD"). */
  min?: string;
  max?: string;
  /** Dates that cannot be chosen (holidays, closed periods). */
  isDisabled?: (isoDate: string) => boolean;
  'aria-label'?: string;
  id?: string;
  className?: string;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

export interface DatePickerProps extends PickerBase {
  /** ISO date "YYYY-MM-DD". */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (isoDate: string) => void;
  /** Shows the weekday ("Fri, Oct 30"). */
  weekday?: boolean;
  /** Shows the year when the surrounding UI does not already establish it. */
  showYear?: boolean;
  /** Docs only: open the calendar on mount. */
  defaultOpen?: boolean;
}

/** Date picker (MUI X DesktopDatePicker): a field-styled button that opens a one-month calendar. Picking a day closes it. */
export function DatePicker({ label, value, defaultValue = null, onChange, placeholder = 'Select date', helperText, error, required, disabled, size = 'md', min, max, isDisabled,
  weekday, showYear = true, defaultOpen, id, className, forceState, ...p }: DatePickerProps) {
  const autoId = useId('dp'); const tid = id || autoId; const helpId = `${tid}-msg`;
  const [v, setV] = useControllable<string | null>(value, defaultValue);
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <Field label={label} htmlFor={tid} required={required} helperText={helperText} error={error} disabled={disabled} className={className} helperId={helpId}>
      <TriggerCtx.Provider value={{ id: tid, display: v ? formatDate(v, { weekday, year: showYear }) : '', placeholder, size, error: !!error, icon: 'calendar', forceState,
        describedBy: error || helperText ? helpId : undefined, ariaLabel: !label ? p['aria-label'] : undefined, required }}>
        <DesktopDatePicker value={toDay(v)} onChange={d => { if (d && d.isValid()) { const iso = d.format(ISO); setV(iso); onChange?.(iso); } }}
          minDate={toDay(min) ?? undefined} maxDate={toDay(max) ?? undefined} shouldDisableDate={isDisabled ? d => isDisabled(d.format(ISO)) : undefined}
          disabled={disabled} open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} closeOnSelect showDaysOutsideCurrentMonth
          slots={{ field: TriggerField as never }} slotProps={{ popper: { placement: 'bottom-start' } }} />
      </TriggerCtx.Provider>
    </Field>
  );
}

/** Figma date-range presets. */
export const RANGE_PRESETS: PickersShortcutsItem<DateRange<Dayjs>>[] = [
  { label: 'Today', getValue: () => [dayjs(), dayjs()] },
  { label: 'Yesterday', getValue: () => [dayjs().subtract(1, 'day'), dayjs().subtract(1, 'day')] },
  { label: 'This week', getValue: () => [dayjs().startOf('week'), dayjs().endOf('week')] },
  { label: 'Last week', getValue: () => [dayjs().subtract(1, 'week').startOf('week'), dayjs().subtract(1, 'week').endOf('week')] },
  { label: 'This month', getValue: () => [dayjs().startOf('month'), dayjs().endOf('month')] },
  { label: 'Last month', getValue: () => [dayjs().subtract(1, 'month').startOf('month'), dayjs().subtract(1, 'month').endOf('month')] },
  { label: 'This year', getValue: () => [dayjs().startOf('year'), dayjs().endOf('year')] },
  { label: 'Last year', getValue: () => [dayjs().subtract(1, 'year').startOf('year'), dayjs().subtract(1, 'year').endOf('year')] },
];

export interface DateRangePickerProps extends PickerBase {
  /** [start, end] as ISO dates. */
  value?: [string | null, string | null];
  defaultValue?: [string | null, string | null];
  onChange?: (range: [string, string]) => void;
  /** Months shown side by side: 2 (Figma, reports) or 1 (narrow panels). */
  calendars?: 1 | 2;
  /** Shows the preset list (Today, This week, Last month…) beside the calendars. */
  presets?: boolean;
  defaultOpen?: boolean;
}

/** Date range picker (MUI X Pro DesktopDateRangePicker): pay periods and report ranges, shown with an en dash ("Oct 1 – Oct 15, 2026"). */
export function DateRangePicker({ label, value, defaultValue = [null, null], onChange, placeholder = 'Select dates', helperText, error, required, disabled, size = 'md', min, max, isDisabled,
  calendars = 2, presets, defaultOpen, id, className, forceState, ...p }: DateRangePickerProps) {
  const autoId = useId('dr'); const tid = id || autoId; const helpId = `${tid}-msg`;
  const [v, setV] = useControllable<[string | null, string | null]>(value, defaultValue);
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <Field label={label} htmlFor={tid} required={required} helperText={helperText} error={error} disabled={disabled} className={className} helperId={helpId}>
      <TriggerCtx.Provider value={{ id: tid, display: v[0] && v[1] ? formatDateRange(v[0], v[1], { year: true }) : '', placeholder, size, error: !!error, icon: 'calendar', forceState,
        describedBy: error || helperText ? helpId : undefined, ariaLabel: !label ? p['aria-label'] : undefined, required }}>
        <DesktopDateRangePicker value={[toDay(v[0]), toDay(v[1])]} calendars={calendars}
          onChange={r => { const [a, b] = r; if (a?.isValid() && b?.isValid()) { const next: [string, string] = [a.format(ISO), b.format(ISO)]; setV(next); onChange?.(next); } }}
          minDate={toDay(min) ?? undefined} maxDate={toDay(max) ?? undefined} shouldDisableDate={isDisabled ? d => isDisabled(d.format(ISO)) : undefined}
          disabled={disabled} open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} showDaysOutsideCurrentMonth={false}
          slots={{ field: TriggerField as never }} slotProps={{ popper: { placement: 'bottom-start' }, shortcuts: presets ? { items: RANGE_PRESETS } : undefined }} />
      </TriggerCtx.Provider>
    </Field>
  );
}
