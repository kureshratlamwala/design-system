import React from 'react';
import { useDefaultSize } from '../../lib/density';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';
import { cx, useControllable, useId } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import { Field } from '../field/Field';

export type FieldSize = 'sm' | 'md' | 'lg';

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'value' | 'defaultValue' | 'onChange'> {
  label?: string;
  helperText?: string;
  error?: string;
  warning?: string;
  info?: string;
  /** Tooltip beside the label. */
  hint?: string;
  /** md 2.5rem (default) · sm 2.25rem (filter bars, table cells) · lg 3rem (prominent modal forms). */
  size?: FieldSize;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, e?: React.ChangeEvent<HTMLInputElement>) => void;
  leadingIcon?: IconName;
  /** Text before the value ("$", "https://"). */
  prefix?: string;
  /** Text after the value ("hrs", "%"). */
  suffix?: string;
  /** Adds a clear button while there is a value. */
  clearable?: boolean;
  /** currency, percent and number right-align digits and set the mobile keyboard. currency adds "$", percent adds "%". */
  format?: 'text' | 'currency' | 'percent' | 'number';
  /** Read-only value with the muted edit icon. Lumber has no lock icon. */
  readOnlyDisplay?: boolean;
  /** Shows "12/120" under the field. Needs maxLength. */
  showCount?: boolean;
  /** Search preset: leading search icon, clear button, type="search". Prefer SearchField. */
  isSearch?: boolean;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

/**
 * Text field (MUI OutlinedInput in a Field): one line of text. The label sits above; errors replace helper text.
 * 2.5rem by default; 2.25rem in filter bars and table cells; 3rem in prominent modal forms.
 */
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, helperText, error, warning, info, hint, size: sizeProp, value, defaultValue = '', onChange, leadingIcon, prefix, suffix, clearable, format = 'text',
    readOnlyDisplay, showCount, isSearch, forceState, className, id, required, disabled, maxLength, ...rest }, ref) {
  const size = useDefaultSize<FieldSize>(sizeProp, 'md', 'sm');
  const autoId = useId('tf'); const inputId = id || autoId; const helpId = `${inputId}-msg`;
  const [v, setV] = useControllable(value, defaultValue);
  const set = (next: string, e?: React.ChangeEvent<HTMLInputElement>) => { setV(next); onChange?.(next, e); };
  const pre = prefix ?? (format === 'currency' ? '$' : undefined);
  const suf = suffix ?? (format === 'percent' ? '%' : undefined);
  const icon = isSearch ? 'search' : leadingIcon;
  const hasMsg = !!(error || warning || info || helperText);
  return (
    <Field label={label} htmlFor={inputId} required={required} hint={hint} helperText={helperText} error={error} warning={warning} info={info} disabled={disabled}
      count={showCount && maxLength ? `${v.length}/${maxLength}` : undefined} className={className} helperId={helpId}>
      <OutlinedInput
        inputRef={ref} id={inputId} value={v} onChange={e => set(e.target.value, e as React.ChangeEvent<HTMLInputElement>)} error={!!error} disabled={disabled}
        readOnly={readOnlyDisplay || rest.readOnly} fullWidth type={isSearch ? 'search' : rest.type}
        className={cx(readOnlyDisplay && 'is-readonly')} data-lds-size={size} data-lds-state={forceState}
        startAdornment={(icon || pre) ? <InputAdornment position="start">{icon && <Icon name={icon} size={20} />}{pre && <span className="lds-input__affix">{pre}</span>}</InputAdornment> : undefined}
        endAdornment={(suf || (clearable || isSearch) || readOnlyDisplay) ? <InputAdornment position="end">
          {suf && <span className="lds-input__affix">{suf}</span>}
          {(clearable || isSearch) && v && !disabled && !readOnlyDisplay && <button type="button" className="lds-input__clear" aria-label="Clear" onClick={() => set('')}><Icon name="x" size={16} /></button>}
          {readOnlyDisplay && <Icon name="edit" size={16} label="Not editable" />}
        </InputAdornment> : undefined}
        inputProps={{
          ...rest, maxLength, 'aria-invalid': !!error || undefined, 'aria-describedby': hasMsg ? helpId : undefined, 'aria-required': required || undefined,
          'aria-label': !label ? (rest['aria-label'] || rest.placeholder) : undefined,
          inputMode: format === 'currency' || format === 'percent' ? 'decimal' : format === 'number' ? 'numeric' : rest.inputMode,
          className: cx(format !== 'text' && 'lds-numeric'),
        }}
      />
    </Field>
  );
});

export interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange'> {
  label?: string;
  helperText?: string;
  error?: string;
  hint?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Visible lines before the field scrolls (resizable vertically). */
  rows?: number;
  showCount?: boolean;
  forceState?: 'hover' | 'focus';
}

/** Text area (MUI OutlinedInput multiline): notes, reasons, descriptions. 3 lines by default, resizable vertically. */
export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, helperText, error, hint, value, defaultValue = '', onChange, rows = 3, showCount, forceState, className, id, required, disabled, maxLength, ...rest }, ref) {
  const autoId = useId('ta'); const tid = id || autoId; const helpId = `${tid}-msg`;
  const [v, setV] = useControllable(value, defaultValue);
  return (
    <Field label={label} htmlFor={tid} required={required} hint={hint} helperText={helperText} error={error} disabled={disabled} className={className} helperId={helpId}
      count={showCount && maxLength ? `${v.length}/${maxLength}` : undefined}>
      {/* A plain <textarea> (not MUI multiline, whose auto-sizing writes px heights inline). Resizable vertically. */}
      <OutlinedInput inputRef={ref} id={tid} inputComponent="textarea" className="lds-textarea" value={v} onChange={e => { setV(e.target.value); onChange?.(e.target.value); }} error={!!error} disabled={disabled} fullWidth
        data-lds-state={forceState} inputProps={{ ...rest, rows, maxLength, 'aria-invalid': !!error || undefined, 'aria-describedby': error || helperText ? helpId : undefined }} />
    </Field>
  );
});

export type SearchFieldProps = Omit<TextFieldProps, 'isSearch' | 'leadingIcon' | 'prefix' | 'format'>;
/** Search field: TextField with the search icon, a clear button and type="search". 2.25rem in toolbars and filter bars. */
export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField({ placeholder = 'Search', size = 'sm', ...p }, ref) {
  return <TextField ref={ref} isSearch placeholder={placeholder} size={size} {...p} />;
});
