import React from 'react';
import ButtonGroup from '@mui/material/ButtonGroup';
import { Button, ButtonSize } from '../button/Button';
import { Icon, IconName } from '../icon/Icon';
import { DropdownMenu, DropdownItem } from '../dropdown-menu/DropdownMenu';

export interface SplitButtonProps {
  /** The main action ("Approve"). */
  label: string;
  onClick?: () => void;
  /** Related actions behind the arrow ("Approve and lock", "Reject"). */
  items: DropdownItem[];
  /** primary for the page's main action; secondary-gray everywhere else. */
  hierarchy?: 'primary' | 'secondary-gray';
  /** xs 2rem in table rows · sm 2.25rem in toolbars · md 2.5rem (default). */
  size?: Extract<ButtonSize, 'xs' | 'sm' | 'md'>;
  leadingIcon?: IconName;
  disabled?: boolean;
  /** Stretch to the parent's width (fixed-width table columns). */
  fullWidth?: boolean;
  /** Accessible name of the arrow button. */
  menuLabel?: string;
  /** Docs and tests only: forced state on the main button. */
  forceState?: 'hover' | 'pressed' | 'focus';
}

/** Split button (MUI ButtonGroup + Button + Menu): one main action, with related actions behind the arrow. */
export function SplitButton({ label, onClick, items, hierarchy = 'primary', size = 'md', leadingIcon, disabled, fullWidth, menuLabel = 'More actions', forceState }: SplitButtonProps) {
  return (
    <ButtonGroup fullWidth={fullWidth} disabled={disabled} aria-label={label} className="lds-split">
      <Button hierarchy={hierarchy} size={size} leadingIcon={leadingIcon} onClick={onClick} disabled={disabled} forceState={forceState} fullWidth={fullWidth}>{label}</Button>
      <DropdownMenu label={menuLabel} items={items} align="end" trigger={t => (
        <Button {...t} hierarchy={hierarchy} size={size} disabled={disabled} aria-label={menuLabel}><Icon name="chevron-down" size={size === 'xs' ? 16 : 20} /></Button>
      )} />
    </ButtonGroup>
  );
}
