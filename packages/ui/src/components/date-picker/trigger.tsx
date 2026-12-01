import React, { createContext, useContext } from 'react';
import { usePickerContext } from '@mui/x-date-pickers/hooks';
import { useForkRef } from '@mui/material/utils';
import { cx } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import type { FieldSize } from '../text-field/TextField';

/* ------------------------------------------------------------------ Trigger field
 * MUI X lets a picker use any field. Lumber pickers use the field-box button (like Select): people choose from the calendar or list,
 * the trigger shows the formatted value. The wrapper passes display text and look through context. */
export interface TriggerInfo { id: string; display: string; placeholder: string; size: FieldSize; error: boolean; icon: IconName; forceState?: 'hover' | 'focus'; describedBy?: string; ariaLabel?: string; required?: boolean }
export const TriggerCtx = createContext<TriggerInfo | null>(null);

export function TriggerField() {
  const t = useContext(TriggerCtx)!;
  const ctx = usePickerContext();
  const ref = useForkRef(ctx.triggerRef as React.Ref<HTMLButtonElement>, ctx.rootRef as unknown as React.Ref<HTMLButtonElement>);
  return (
    <button ref={ref} id={t.id} type="button" disabled={ctx.disabled} aria-haspopup="dialog" aria-expanded={ctx.open} aria-label={t.ariaLabel}
      aria-describedby={t.describedBy} aria-invalid={t.error || undefined} aria-required={t.required || undefined}
      className={cx('lds-fieldbox', ctx.open && 'is-open', t.error && 'is-error', ctx.rootClassName)} data-lds-size={t.size} data-lds-state={t.forceState}
      onClick={() => ctx.setOpen(o => !o)}>
      <span className={cx('lds-fieldbox__value', !t.display && 'is-placeholder')}>{t.display || t.placeholder}</span>
      <span className="lds-fieldbox__icon"><Icon name={t.icon} size={20} /></span>
    </button>
  );
}

