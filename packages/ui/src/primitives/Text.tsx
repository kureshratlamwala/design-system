import React, { useLayoutEffect, useRef, useState } from 'react';
import { cx } from '../lib/utils';
import { TextColor, v } from './types';
import { Tooltip } from '../components/tooltip/Tooltip';
import './primitives.css';

export interface TextProps extends Omit<React.HTMLAttributes<HTMLElement>, 'color'> {
  as?: 'span' | 'p' | 'strong' | 'em' | 'div' | 'label' | 'dt' | 'dd' | 'li' | 'time';
  /** large 16 / medium 14 (default) / small 12. */
  size?: 'large' | 'medium' | 'small';
  weight?: 'regular' | 'medium' | 'semibold';
  color?: TextColor;
  align?: 'start' | 'center' | 'end';
  /** Truncate to this many lines. One line shows the full text in a tooltip when cut off. */
  maxLines?: number;
  /** Tabular figures for numbers that line up. */
  numeric?: boolean;
  htmlFor?: string;
}

/** Text: token-backed body typography. All product text goes through Text or Heading. */
export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  { as: Tag = 'span', size = 'medium', weight, color = 'color.text', align, maxLines, numeric, className, style, title, children, ...rest }, fwd) {
  const inner = useRef<HTMLElement | null>(null);
  const [cut, setCut] = useState(false);
  useLayoutEffect(() => {
    const el = inner.current; if (!el || !maxLines) return;
    const check = () => setCut(maxLines === 1 ? el.scrollWidth > el.clientWidth + 1 : el.scrollHeight > el.clientHeight + 1);
    check(); const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null; ro?.observe(el); return () => ro?.disconnect();
  }, [maxLines, children]);
  const node = React.createElement(Tag, {
    ref: (el: HTMLElement | null) => { inner.current = el; if (typeof fwd === 'function') fwd(el); else if (fwd) fwd.current = el; },
    tabIndex: cut ? 0 : undefined,
    className: cx('lds-text', `lds-text--${size}`, weight && `lds-text--w-${weight}`, maxLines === 1 && 'lds-text--truncate', maxLines && maxLines > 1 && 'lds-text--clamp', numeric && 'lds-text--numeric', className),
    style: { color: v(color), textAlign: align, WebkitLineClamp: maxLines && maxLines > 1 ? maxLines : undefined, ...style },
    title, ...rest,
  }, children);
  // Every truncation shows the full text in the Lumber tooltip.
  return cut && (typeof children === 'string' || typeof children === 'number') ? <Tooltip content={String(children)}>{node}</Tooltip> : node;
});

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** large 24 (page, modal) / medium 20 (side panel) / small 16 (section, card) / xsmall 14 (sub-section). */
  size: 'large' | 'medium' | 'small' | 'xsmall';
  /** Semantic level; defaults by size so the outline stays correct. */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';
  color?: TextColor;
}

const LEVEL = { large: 'h1', medium: 'h2', small: 'h3', xsmall: 'h4' } as const;

/** Heading: the four Lumber heading styles, all 600 weight, sentence case. */
export function Heading({ size, as, color = 'color.text', className, style, ...rest }: HeadingProps) {
  return React.createElement(as || LEVEL[size], { className: cx('lds-heading', `lds-heading--${size}`, className), style: { color: v(color), ...style }, ...rest });
}

export interface MetricTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** large 24 for metric cards, medium 16 for totals, body 14 for table cells. */
  size?: 'large' | 'medium' | 'body';
  /** Value to format. Strings render as given. */
  value: number | string;
  format?: 'currency' | 'number' | 'hours' | 'percent';
  currency?: string;
  /** Show zero in the disabled colour. */
  dimZero?: boolean;
  /** Accounting negatives: (1,234.00). */
  accounting?: boolean;
}

/** MetricText: numbers and money with tabular figures. Right-align it in table cells. */
export function MetricText({ size = 'body', value, format = 'currency', currency = 'USD', dimZero = true, accounting, className, ...rest }: MetricTextProps) {
  let txt = String(value); let zero = false; let neg = false;
  if (typeof value === 'number') {
    zero = value === 0; neg = value < 0; const a = Math.abs(value);
    txt = format === 'currency' ? new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(a)
      : format === 'hours' ? `${a.toFixed(2)}` : format === 'percent' ? `${a.toFixed(1)}%` : new Intl.NumberFormat('en-US').format(a);
    if (neg) txt = accounting ? `(${txt})` : `-${txt}`;
  }
  return <span className={cx('lds-metric', `lds-metric--${size}`, zero && dimZero && 'is-zero', className)} {...rest}>{txt}</span>;
}

/** VisuallyHidden: content for screen readers only. */
export function VisuallyHidden({ children, as: Tag = 'span' }: { children: React.ReactNode; as?: 'span' | 'div' | 'h2' | 'h3' }) {
  return <Tag className="lds-visually-hidden">{children}</Tag>;
}
