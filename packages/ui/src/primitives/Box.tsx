import React from 'react';
import { cx } from '../lib/utils';
import { BackgroundColor, BorderColor, Radius, Shadow, Space, cleanStyle, v } from './types';
import { Responsive, mergeResponsive, responsive } from './responsive';
import './primitives.css';

export interface BoxProps extends Omit<React.HTMLAttributes<HTMLElement>, 'color'> {
  /** Rendered element. */
  as?: 'div' | 'span' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul' | 'ol' | 'li' | 'fieldset' | 'dl' | 'dt' | 'dd' | 'label' | 'form';
  /** Padding as a space token. padding, paddingInline and paddingBlock accept per-breakpoint values: { base: 'space.200', md: 'space.400' }. */
  padding?: Responsive<Space>; paddingInline?: Responsive<Space>; paddingBlock?: Responsive<Space>;
  paddingBlockStart?: Space; paddingBlockEnd?: Space; paddingInlineStart?: Space; paddingInlineEnd?: Space;
  backgroundColor?: BackgroundColor;
  /** Adds a 1px border in the given colour. */
  borderColor?: BorderColor;
  /** Border on one edge only (dividers). */
  borderBlockEnd?: BorderColor; borderBlockStart?: BorderColor;
  borderRadius?: Radius;
  shadow?: Shadow;
  /** Fill the parent's width. */
  fullWidth?: boolean;
  testId?: string;
}

/**
 * Box: a generic container with managed access to tokens. Every visual property is a token name,
 * so a raw colour or pixel value cannot be expressed. Use Box instead of a styled div.
 */
export const Box = React.forwardRef<HTMLElement, BoxProps>(function Box(
  { as: Tag = 'div', padding, paddingInline, paddingBlock, paddingBlockStart, paddingBlockEnd, paddingInlineStart, paddingInlineEnd,
    backgroundColor, borderColor, borderBlockEnd, borderBlockStart, borderRadius, shadow, fullWidth, testId, className, style, ...rest }, ref) {
  const r = mergeResponsive(responsive('pad', 'padding', padding, v), responsive('padi', 'paddingInline', paddingInline, v), responsive('padb', 'paddingBlock', paddingBlock, v));
  const s: React.CSSProperties = {
    ...r.style,
    paddingBlockStart: paddingBlockStart && v(paddingBlockStart), paddingBlockEnd: paddingBlockEnd && v(paddingBlockEnd),
    paddingInlineStart: paddingInlineStart && v(paddingInlineStart), paddingInlineEnd: paddingInlineEnd && v(paddingInlineEnd),
    backgroundColor: backgroundColor && v(backgroundColor), border: borderColor && `var(--lds-border-width) solid ${v(borderColor)}`,
    borderBlockEnd: borderBlockEnd && `var(--lds-border-width) solid ${v(borderBlockEnd)}`, borderBlockStart: borderBlockStart && `var(--lds-border-width) solid ${v(borderBlockStart)}`,
    borderRadius: borderRadius && v(borderRadius), boxShadow: shadow && v(shadow), width: fullWidth ? '100%' : undefined, ...style,
  };
  return React.createElement(Tag, { ref, className: cx('lds-box', r.className, className), style: cleanStyle(s), 'data-testid': testId, ...rest });
});
