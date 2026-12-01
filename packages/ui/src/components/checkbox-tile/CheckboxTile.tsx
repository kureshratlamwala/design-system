import React from 'react';
import MuiCheckbox from '@mui/material/Checkbox';
import MuiRadio from '@mui/material/Radio';
import { cx, useControllable, useId } from '../../lib/utils';
import { FeaturedIcon } from '../featured-icon/FeaturedIcon';
import type { IconName } from '../icon/Icon';

export interface CheckboxTileProps {
  title: string;
  description?: React.ReactNode;
  icon?: IconName;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** radio: one of a set (pass the same name); checkbox: any number. */
  control?: 'checkbox' | 'radio';
  name?: string;
  value?: string;
  disabled?: boolean;
  /**
   * Which side the checkbox or radio sits on. Default: start (left), the product's usual tile; end (right) when the tile has an icon,
   * so the icon leads. Set it to override either way.
   */
  controlPosition?: 'start' | 'end';
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

const Box = ({ on, radio }: { on?: boolean; radio?: boolean }) => <span className={radio ? 'lds-rdo' : 'lds-cbx'} aria-hidden>{on && !radio && <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg>}</span>;

/** Checkbox tile (MUI Checkbox/Radio in a card label): a large selectable option with a title, description and optional icon. */
export function CheckboxTile({ title, description, icon, checked, defaultChecked = false, onChange, control = 'checkbox', name, value, disabled, controlPosition, forceState }: CheckboxTileProps) {
  const [on, set] = useControllable(checked, defaultChecked, onChange); const id = useId('tile');
  const Ctl = control === 'radio' ? MuiRadio : MuiCheckbox;
  const pos = controlPosition ?? (icon ? 'end' : 'start');
  const ctl = <Ctl id={id} name={name} value={value} checked={on} disabled={disabled} onChange={e => set(e.target.checked)} disableRipple
    icon={<Box radio={control === 'radio'} />} checkedIcon={<Box on radio={control === 'radio'} />} slotProps={{ input: { 'aria-describedby': undefined } as React.InputHTMLAttributes<HTMLInputElement> }} />;
  return (
    <label htmlFor={id} className={cx('lds-tile', on && 'is-checked', disabled && 'is-disabled')} data-lds-control={pos} data-lds-state={forceState}>
      {pos === 'start' && ctl}
      {icon && <FeaturedIcon icon={icon} tone="brand" variant="tile" />}
      <span className="lds-tile__body"><span className="lds-tile__title">{title}</span>{description && <span className="lds-tile__desc">{description}</span>}</span>
      {pos === 'end' && ctl}
    </label>
  );
}
