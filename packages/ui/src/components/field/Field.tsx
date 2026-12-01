import React from 'react';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormHelperText from '@mui/material/FormHelperText';
import { cx } from '../../lib/utils';
import { Icon } from '../icon/Icon';
import { Tooltip } from '../tooltip/Tooltip';

export interface FieldProps {
  label?: React.ReactNode;
  /** Ties the label to the control. */
  htmlFor?: string;
  required?: boolean;
  /** Short explanation in a tooltip beside the label. */
  hint?: string;
  /** Neutral guidance under the control. Replaced by error, warning or info when set. */
  helperText?: React.ReactNode;
  /** Error message: say what is wrong and how to fix it. */
  error?: React.ReactNode;
  /** Non-blocking caution ("This overrides the pay group rate"). */
  warning?: React.ReactNode;
  /** Non-blocking notice in grey ("Changes apply from the next pay period"). */
  info?: React.ReactNode;
  /** Character count under the control ("12/120"). */
  count?: string;
  disabled?: boolean;
  /** id of the message row, for aria-describedby on the control. */
  helperId?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Field (MUI FormControl + FormLabel + FormHelperText): label, control and one message, stacked with a 0.375rem gap.
 * Every form control renders inside a Field. Only one message shows, in priority order error › warning › info › helper.
 */
export function Field({ label, htmlFor, required, hint, helperText, error, warning, info, count, disabled, helperId, className, children }: FieldProps) {
  const msg = error ? { tone: 'error', icon: 'alert-circle', text: error } : warning ? { tone: 'warning', icon: 'alert-triangle', text: warning }
    : info ? { tone: 'info', icon: 'info', text: info } : helperText ? { tone: 'helper', icon: undefined, text: helperText } : null;
  return (
    <FormControl className={cx('lds-field', className)} error={!!error} disabled={disabled} required={required} fullWidth>
      {label && (
        <FormLabel htmlFor={htmlFor} required={required}>
          {label}
          {hint && <Tooltip content={hint}><span className="lds-field__hint" tabIndex={0} role="img" aria-label={hint}><Icon name="help-circle" size={16} /></span></Tooltip>}
        </FormLabel>
      )}
      {children}
      {(msg || count) && (
        <div className="lds-field__foot">
          {msg ? <FormHelperText id={helperId} component="span" error={msg.tone === 'error'} className={`lds-msg lds-msg--${msg.tone}`}>
            {msg.icon && <Icon name={msg.icon as 'info'} size={16} />}<span>{msg.text}</span>
          </FormHelperText> : <span />}
          {count && <span className="lds-field__count" aria-live="polite">{count}</span>}
        </div>
      )}
    </FormControl>
  );
}
