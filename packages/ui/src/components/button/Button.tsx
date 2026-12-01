import React from 'react';
import { useDefaultSize } from '../../lib/density';
import MuiButton from '@mui/material/Button';
import MuiIconButton from '@mui/material/IconButton';
import { cx } from '../../lib/utils';
import { Icon, IconName } from '../icon/Icon';
import { Spinner } from '../spinner/Spinner';

/** Figma LDS hierarchy. primary: the one main action. secondary-gray: every other action. secondary-color: a blue outlined alternative.
 * tertiary-gray / tertiary-color: low-emphasis, no border (toolbars, cancel). link-color / link-gray: an action that reads as text. */
export type ButtonHierarchy = 'primary' | 'secondary-gray' | 'secondary-color' | 'tertiary-gray' | 'tertiary-color' | 'link-color' | 'link-gray';
/** xs 32 (in-table) · sm 36 (toolbars) · md 40 (default) · lg 44 · xl 48 (prominent CTAs). */
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
/** Docs and tests only: render a state without interaction. Never set in product code. */
export type InteractionState = 'hover' | 'pressed' | 'focus';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  hierarchy?: ButtonHierarchy;
  /** Destructive actions (delete, remove): switches any hierarchy to the error colours. */
  destructive?: boolean;
  size?: ButtonSize;
  /** Icon before the label. */
  leadingIcon?: IconName;
  /** Icon after the label (dropdown chevrons, external links). */
  trailingIcon?: IconName;
  /** A status dot before the label (Figma "Dot leading"). */
  dot?: boolean;
  /** Shows a spinner in place of the leading icon, keeps the width and blocks clicks. */
  loading?: boolean;
  /** Stretch to the container width. */
  fullWidth?: boolean;
  /** Renders a link that looks like a button. */
  href?: string;
  /** Docs and tests only. */
  forceState?: InteractionState;
}

/** MUI variant per hierarchy, so semantics and raw-MUI parity stay intact; the theme styles each by data-lds-hierarchy. */
const VARIANT: Record<ButtonHierarchy, 'contained' | 'outlined' | 'text'> = {
  primary: 'contained', 'secondary-gray': 'outlined', 'secondary-color': 'outlined', 'tertiary-gray': 'text', 'tertiary-color': 'text', 'link-color': 'text', 'link-gray': 'text',
};
const MUI_SIZE = { xs: 'small', sm: 'small', md: 'medium', lg: 'large', xl: 'large' } as const;
export const iconSizeFor = (size: ButtonSize) => (size === 'xs' || size === 'sm' ? 16 : 20);

/**
 * Button (MUI Button). Hierarchy, destructive and size are the only visual inputs: variant, colour, ripple and sx are locked,
 * so every Lumber button looks the same. Raw MUI Buttons in the product get the same look from the Lumber theme.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { hierarchy = 'primary', destructive = false, size: sizeProp, leadingIcon, trailingIcon, dot, loading = false, fullWidth, className, children, disabled, type = 'button', href, forceState, ...rest }, ref) {
  const size = useDefaultSize<ButtonSize>(sizeProp, 'md', 'sm');
  const is = iconSizeFor(size);
  const start = loading ? <Spinner size={16} label="Loading" /> : leadingIcon ? <Icon name={leadingIcon} size={is} /> : dot ? <span className="lds-btn-dot" aria-hidden /> : undefined;
  return (
    <MuiButton ref={ref} type={href ? undefined : type} href={href} variant={VARIANT[hierarchy]} color={destructive ? 'error' : hierarchy.endsWith('gray') ? 'secondary' : 'primary'}
      size={MUI_SIZE[size]} fullWidth={fullWidth} disabled={disabled || loading} aria-busy={loading || undefined}
      data-lds-hierarchy={hierarchy} data-lds-destructive={destructive ? 'true' : undefined} data-lds-size={size} data-lds-state={forceState}
      className={cx('lds-btn', className)} startIcon={start} endIcon={trailingIcon && !loading ? <Icon name={trailingIcon} size={is} /> : undefined}
      {...(rest as object)}>
      {children}
    </MuiButton>
  );
});

export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'color'> {
  icon: IconName;
  /** Required accessible name; also shown as a native title. */
  label: string;
  /** Same hierarchies as Button, plus inverse for dark surfaces (top navigation). Default tertiary-gray. */
  hierarchy?: Exclude<ButtonHierarchy, 'link-color' | 'link-gray'> | 'inverse';
  destructive?: boolean;
  /** Square: xs 32 · sm 36 · md 40 · lg 44 · xl 48. */
  size?: ButtonSize;
  forceState?: InteractionState;
}

/** Icon-only button (MUI IconButton). Always has an accessible name. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, hierarchy = 'tertiary-gray', destructive, size: sizeProp, className, type = 'button', forceState, ...rest }, ref) {
  const size = useDefaultSize<ButtonSize>(sizeProp, 'md', 'sm');
  return (
    <MuiIconButton ref={ref} type={type} aria-label={label} title={label} size={size === 'xs' || size === 'sm' ? 'small' : 'medium'}
      data-lds-hierarchy={hierarchy} data-lds-destructive={destructive ? 'true' : undefined} data-lds-size={size} data-lds-state={forceState}
      className={cx('lds-icon-btn', className)} {...(rest as object)}>
      <Icon name={icon} size={iconSizeFor(size)} />
    </MuiIconButton>
  );
});

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Alignment of the group (modal footers and page actions align end). */
  align?: 'start' | 'end' | 'between';
}

/** Lays out related buttons with the standard 0.75rem gap. Primary goes last. */
export function ButtonGroup({ align = 'end', className, style, ...rest }: ButtonGroupProps) {
  return <div role="group" className={cx('lds-btn-group', className)}
    style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--lds-space-150)', justifyContent: align === 'start' ? 'flex-start' : align === 'between' ? 'space-between' : 'flex-end', ...style }} {...rest} />;
}
