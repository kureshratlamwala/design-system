/**
 * Responsive values for primitives.
 *
 * Lumber screens are container-first: a component adapts to the space it is given (a page column, a modal,
 * a side panel), not to the browser window. Breakpoints are therefore evaluated against the nearest
 * query container. Page main, ModalDialog body, SidePanel body and <Container> are query containers.
 *
 *   <Grid templateColumns={{ base: 1, md: 2, lg: 3 }} gap={{ base: 'space.200', md: 'space.300' }} />
 *
 * Breakpoints are mobile-first minimums and match the breakpoint tokens:
 *   base 0 · sm 40rem · md 60rem · lg 80rem · xl 100rem
 */
export const BREAKPOINTS = ['base', 'sm', 'md', 'lg', 'xl'] as const;
export type Breakpoint = typeof BREAKPOINTS[number];
export const BREAKPOINT_MIN: Record<Breakpoint, string> = { base: '0', sm: '40rem', md: '60rem', lg: '80rem', xl: '100rem' };

/** A single value, or one value per breakpoint (mobile-first; missing breakpoints inherit the one below). */
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

export const isResponsiveObject = <T,>(v: Responsive<T> | undefined): v is Partial<Record<Breakpoint, T>> =>
  !!v && typeof v === 'object' && !Array.isArray(v) && BREAKPOINTS.some(b => b in (v as object));

export interface ResponsiveStyle { className?: string; style: Record<string, string> }

/**
 * Resolve a responsive prop into CSS.
 * - Scalar values become a plain inline declaration (`css` property), exactly as before.
 * - Per-breakpoint objects become custom properties (--lds-r-{key}-{bp}) plus the class lds-r-{key};
 *   primitives.css switches between them with container queries. Missing steps inherit the step below,
 *   so every custom property is always defined.
 */
export function responsive<T>(key: string, css: string, value: Responsive<T> | undefined, toCss: (v: T) => string | undefined): ResponsiveStyle {
  if (value === undefined || value === null) return { style: {} };
  if (!isResponsiveObject(value)) { const c = toCss(value as T); return { style: c === undefined ? {} : { [css]: c } }; }
  const style: Record<string, string> = {};
  let prev: string | undefined;
  for (const bp of BREAKPOINTS) {
    const raw = (value as Partial<Record<Breakpoint, T>>)[bp];
    const c = raw === undefined ? prev : toCss(raw);
    if (c !== undefined) { style[`--lds-r-${key}-${bp}`] = c; prev = c; }
  }
  if (!Object.keys(style).length) return { style: {} };
  // Steps below the first defined one fall back to the CSS initial value.
  return { className: `lds-r-${key}`, style };
}

/** Merge several ResponsiveStyle results. */
export function mergeResponsive(...parts: ResponsiveStyle[]): ResponsiveStyle {
  const cls = parts.map(p => p.className).filter(Boolean).join(' ');
  return { className: cls || undefined, style: Object.assign({}, ...parts.map(p => p.style)) };
}
