import React from 'react';
import { cx } from '../lib/utils';
import { BackgroundColor, Radius, Space, cleanStyle, v } from './types';
import './primitives.css';

export interface PressableProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  padding?: Space; paddingInline?: Space; paddingBlock?: Space;
  backgroundColor?: BackgroundColor;
  borderRadius?: Radius;
  /** Hover and press fill, from the neutral or brand scale. */
  interaction?: 'neutral' | 'brand' | 'none';
  testId?: string;
}

/**
 * Pressable: the base for custom clickable elements (clickable rows, cards, tiles).
 * Always a real <button>, always focusable with the focus ring. Prefer Button when the design is a button.
 */
export const Pressable = React.forwardRef<HTMLButtonElement, PressableProps>(function Pressable(
  { padding, paddingInline, paddingBlock, backgroundColor, borderRadius, interaction = 'neutral', type = 'button', className, style, testId, ...rest }, ref) {
  return <button ref={ref} type={type} data-testid={testId} className={cx('lds-pressable', `lds-pressable--${interaction}`, className)}
    style={cleanStyle({ padding: padding && v(padding), paddingInline: paddingInline && v(paddingInline), paddingBlock: paddingBlock && v(paddingBlock), backgroundColor: backgroundColor && v(backgroundColor), borderRadius: borderRadius && v(borderRadius), ...style })} {...rest} />;
});

export interface AnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Opens in a new tab and adds an accessible hint. */
  newWindow?: boolean;
}

/** Anchor: the base for custom links. Use Link for text links. */
export const Anchor = React.forwardRef<HTMLAnchorElement, AnchorProps>(function Anchor({ newWindow, className, children, ...rest }, ref) {
  return <a ref={ref} className={cx('lds-anchor', className)} target={newWindow ? '_blank' : undefined} rel={newWindow ? 'noopener noreferrer' : undefined} {...rest}>
    {children}{newWindow && <span className="lds-visually-hidden"> (opens in a new tab)</span>}
  </a>;
});

/** Focusable: makes any element keyboard-focusable with the standard focus ring. */
export function Focusable({ children, label }: { children: React.ReactElement; label?: string }) {
  return React.cloneElement(children, { tabIndex: 0, 'aria-label': label ?? children.props['aria-label'], className: cx(children.props.className, 'lds-focusable') });
}
