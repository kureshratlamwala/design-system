import React from 'react';
import { cx } from '../lib/utils';
import { Space, cleanStyle, v } from './types';
import { Breakpoint, Responsive, mergeResponsive, responsive } from './responsive';
import './primitives.css';

type Align = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
type Spread = 'space-between' | 'space-around' | 'center' | 'end' | 'start';
const ai: Record<Align, string> = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch', baseline: 'baseline' };
const sp = (t: Space) => v(t);

interface LayoutBase extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'span' | 'ul' | 'ol' | 'section' | 'header' | 'footer' | 'nav' | 'form' | 'fieldset';
  /** Gap between children, as a space token. Accepts per-breakpoint values: { base: 'space.150', md: 'space.300' }. */
  space?: Responsive<Space>;
  alignBlock?: Align;
  alignInline?: Align;
  spread?: Spread;
  grow?: 'hug' | 'fill';
  testId?: string;
}

export interface InlineProps extends LayoutBase {
  /** Wrap onto new lines when space runs out. */
  shouldWrap?: boolean;
  /** Gap between wrapped rows; defaults to space. */
  rowSpace?: Responsive<Space>;
  /** Element placed between children, e.g. "·". */
  separator?: React.ReactNode;
  /** Switch to a vertical stack below this breakpoint (e.g. "sm" stacks on phones and narrow panels). */
  stackBelow?: Exclude<Breakpoint, 'base'>;
}

/** Inline: horizontal layout of direct children with a token gap. */
export const Inline = React.forwardRef<HTMLElement, InlineProps>(function Inline(
  { as: Tag = 'div', space = 'space.0', rowSpace, alignBlock = 'start', alignInline, spread, grow = 'hug', shouldWrap, separator, stackBelow, className, style, testId, children, ...rest }, ref) {
  const kids = separator ? React.Children.toArray(children).flatMap((c, i, a) => i < a.length - 1 ? [c, <span key={`sep${i}`} aria-hidden className="lds-inline__sep">{separator}</span>] : [c]) : children;
  const r = mergeResponsive(responsive('cgap', 'columnGap', space, sp), responsive('rgap', 'rowGap', rowSpace ?? space, sp));
  return React.createElement(Tag, {
    ref, className: cx('lds-inline', r.className, stackBelow && `lds-stack-below-${stackBelow}`, className), 'data-testid': testId,
    style: cleanStyle({ ...r.style, alignItems: ai[alignBlock], justifyContent: spread || (alignInline && ai[alignInline]), flexWrap: shouldWrap ? 'wrap' : 'nowrap', width: grow === 'fill' ? '100%' : undefined, ...style }), ...rest,
  }, kids);
});

export type StackProps = LayoutBase;

/** Stack: vertical layout of direct children with a token gap. */
export const Stack = React.forwardRef<HTMLElement, StackProps>(function Stack(
  { as: Tag = 'div', space = 'space.0', alignBlock, alignInline = 'stretch', spread, grow = 'hug', className, style, testId, ...rest }, ref) {
  const r = responsive('gap', 'gap', space, sp);
  return React.createElement(Tag, {
    ref, className: cx('lds-stack', r.className, className), 'data-testid': testId,
    style: cleanStyle({ ...r.style, alignItems: ai[alignInline], justifyContent: spread || (alignBlock && ai[alignBlock]), height: grow === 'fill' ? '100%' : undefined, ...style }), ...rest,
  });
});

export interface FlexProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'span' | 'ul' | 'ol' | 'section';
  /** Accepts per-breakpoint values: { base: 'column', md: 'row' }. */
  direction?: Responsive<'row' | 'column' | 'row-reverse' | 'column-reverse'>;
  gap?: Responsive<Space>; rowGap?: Responsive<Space>; columnGap?: Responsive<Space>;
  alignItems?: Align; justifyContent?: Spread | 'start'; wrap?: 'wrap' | 'nowrap';
}

/** Flex: the CSS flexbox API with token gaps. Prefer Inline or Stack; use Flex when direction changes at a breakpoint. */
export const Flex = React.forwardRef<HTMLElement, FlexProps>(function Flex(
  { as: Tag = 'div', direction = 'row', gap, rowGap, columnGap, alignItems, justifyContent, wrap, className, style, ...rest }, ref) {
  const r = mergeResponsive(
    responsive('dir', 'flexDirection', direction, d => d),
    responsive('gap', 'gap', gap, sp), responsive('rgap', 'rowGap', rowGap, sp), responsive('cgap', 'columnGap', columnGap, sp),
  );
  return React.createElement(Tag, {
    ref, className: cx('lds-flex', r.className, className),
    style: cleanStyle({ ...r.style, alignItems: alignItems && ai[alignItems], justifyContent, flexWrap: wrap, ...style }), ...rest,
  });
});

export interface GridProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'ul' | 'ol' | 'section' | 'dl';
  /**
   * Column template: a number of equal columns or a grid-template-columns string.
   * Accepts per-breakpoint values: { base: 1, sm: 2, lg: 4 }.
   */
  templateColumns?: Responsive<string | number>;
  /** Fluid equal columns with a minimum width, e.g. "15rem": as many as fit, no breakpoints needed. Overrides templateColumns. */
  minColumnWidth?: string;
  gap?: Responsive<Space>; rowGap?: Responsive<Space>; columnGap?: Responsive<Space>;
  alignItems?: Align;
}

const cols = (c: string | number) => (typeof c === 'number' ? `repeat(${c}, minmax(0, 1fr))` : c);

/** Grid: the CSS grid API with token gaps. Use for card grids, metric rows and form columns. */
export const Grid = React.forwardRef<HTMLElement, GridProps>(function Grid(
  { as: Tag = 'div', templateColumns, minColumnWidth, gap, rowGap, columnGap, alignItems, className, style, ...rest }, ref) {
  const r = mergeResponsive(
    minColumnWidth ? { style: { gridTemplateColumns: `repeat(auto-fill, minmax(min(${minColumnWidth}, 100%), 1fr))` } } : responsive('cols', 'gridTemplateColumns', templateColumns, cols),
    responsive('gap', 'gap', gap, sp), responsive('rgap', 'rowGap', rowGap, sp), responsive('cgap', 'columnGap', columnGap, sp),
  );
  return React.createElement(Tag, {
    ref, className: cx('lds-grid', r.className, className),
    style: cleanStyle({ ...r.style, alignItems: alignItems && ai[alignItems], ...style }), ...rest,
  });
});

export interface BleedProps extends React.HTMLAttributes<HTMLDivElement> { all?: Space; inline?: Space; block?: Space; }

/** Bleed: pulls content outward by a negative token margin (edge-to-edge tables inside padded cards). */
export function Bleed({ all, inline, block, style, className, ...rest }: BleedProps) {
  const neg = (t?: Space) => (t ? `calc(${v(t)} * -1)` : undefined);
  return <div className={cx('lds-bleed', className)} style={{ margin: neg(all), marginInline: neg(inline), marginBlock: neg(block), ...style }} {...rest} />;
}

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article' | 'aside' | 'main';
  /** Optional container name so descendants can target it explicitly. */
  name?: string;
}

/**
 * Container: makes its width the reference for every responsive prop and component inside it.
 * Page main, ModalDialog and SidePanel bodies are already containers; add one around any other region
 * whose width differs from the page (a dashboard column, a split view, an embedded widget).
 * It must get its width from its parent (block or stretched flex/grid item), not from its content.
 */
export const Container = React.forwardRef<HTMLElement, ContainerProps>(function Container({ as: Tag = 'div', name, className, style, ...rest }, ref) {
  return React.createElement(Tag, { ref, className: cx('lds-container', className), style: name ? { containerName: name, ...style } : style, ...rest });
});

export interface ShowProps { children: React.ReactNode; /** Show only at or above this breakpoint. */ above?: Exclude<Breakpoint, 'base'>; /** Show only below this breakpoint. */ below?: Exclude<Breakpoint, 'base'>; as?: 'div' | 'span'; }

/**
 * Show: render content only at some container widths (a compact summary on phones, a full toolbar on desktop).
 * Both versions stay in the DOM; hidden content is display:none, so it is also hidden from assistive technology.
 */
export function Show({ children, above, below, as: Tag = 'div' }: ShowProps) {
  return <Tag className={cx('lds-show', above && `lds-show--above-${above}`, below && `lds-show--below-${below}`)}>{children}</Tag>;
}
