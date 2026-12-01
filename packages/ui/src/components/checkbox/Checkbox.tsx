import React, { useLayoutEffect, useRef } from 'react';
import MuiCheckbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

export interface CheckboxProps {
  label?: React.ReactNode;
  description?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  /** Mixed state for "select all" when some rows are selected. */
  indeterminate?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  value?: string;
  id?: string;
  'aria-label'?: string;
  /** sm 1rem (default, tables and dense forms) · md 1.25rem (Figma md). */
  size?: 'sm' | 'md';
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

const Box16 = ({ mark }: { mark?: 'check' | 'dash' }) => (
  <span className="lds-cbx" aria-hidden>
    {mark && <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{mark === 'dash' ? <path d="M2.5 6h7" /> : <path d="m2.5 6.2 2.3 2.3 4.7-5" />}</svg>}
  </span>
);

/** Checkbox (MUI Checkbox): 1rem box. With a label it renders a FormControlLabel; without one, pass aria-label. */
export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  { label, description, indeterminate, disabled, 'aria-label': ariaLabel, id, size = 'sm', forceState, ...rest }, ref) {
  // Native checkboxes express "mixed" through the indeterminate property, not aria-checked (which MUI adds).
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => { const el = input.current; if (!el) return; el.indeterminate = !!indeterminate; el.removeAttribute('aria-checked'); });
  const box = <MuiCheckbox ref={ref} id={id} disabled={disabled} indeterminate={indeterminate} data-lds-size={size} data-lds-state={forceState} icon={<Box16 />} checkedIcon={<Box16 mark="check" />} indeterminateIcon={<Box16 mark="dash" />}
    slotProps={{ input: { ref: input, 'aria-label': label ? undefined : ariaLabel } as React.InputHTMLAttributes<HTMLInputElement> }} {...rest} />;
  if (!label) return box;
  return <FormControlLabel control={box} disabled={disabled} className="lds-cb"
    label={<span style={{ display: 'flex', flexDirection: 'column', gap: 'var(--lds-space-025)' }}><span>{label}</span>{description && <span style={{ fontWeight: 'var(--lds-font-weight-regular)', color: 'var(--lds-color-text-subtlest)' }}>{description}</span>}</span>} />;
});
