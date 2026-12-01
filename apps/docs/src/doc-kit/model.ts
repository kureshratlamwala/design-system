/**
 * DocModel: the declarative description of a component that every docs section is generated from.
 * Adding a component to the docs means writing one model; the state matrix, size table, configuration table,
 * playground, fixtures and conformance cells all come from it.
 */
import type React from 'react';

export type Props = Record<string, unknown>;
/** code: the real-API snippet shown under the row name when the axis is a docs-only grouping (e.g. checked="indeterminate"). */
export interface Opt { value: string | number | boolean; label: string; description?: string; props?: Props; code?: string }

/** Interaction states shown as matrix columns. forceState renders hover/pressed/focus without interaction. */
export const STATE_PROPS: Record<string, Props> = {
  default: {}, hover: { forceState: 'hover' }, pressed: { forceState: 'pressed' }, focus: { forceState: 'focus' },
  disabled: { disabled: true }, loading: { loading: true },
  error: { error: 'Enter a value' }, readonly: { readOnlyDisplay: true },
};
export const STATE_LABEL: Record<string, string> = { default: 'Default', hover: 'Hover', pressed: 'Pressed', focus: 'Focus (keyboard)', disabled: 'Disabled', loading: 'Loading', error: 'Error', readonly: 'Read only' };

/** What each state means, shown when a matrix lists states as rows. Models can override per state with stateNotes. */
export const STATE_DESC: Record<string, string> = {
  default: 'At rest.', hover: 'Pointer over the control.', pressed: 'While pressed.', focus: 'Keyboard focus; fields also show it while typing.',
  disabled: 'Not available. Say why nearby.', loading: 'Working; not clickable.', error: 'Invalid value. The message says how to fix it.', readonly: 'A value that cannot be changed here.',
};
export const STATE_CODE: Record<string, string> = { default: '', hover: ':hover', pressed: ':active', focus: ':focus-visible', disabled: 'disabled', loading: 'loading', error: 'error="…"', readonly: 'readOnlyDisplay' };

export interface Matrix {
  id: string;
  /** Render states as rows and the row prop as columns (fields: states × placeholder/filled). Cells and fixtures are unchanged. */
  transpose?: boolean;
  /** Per-state descriptions when transposed. */
  stateNotes?: Record<string, string>;
  title: string;
  description?: string;
  /** Rows: one prop and its values (each with a description). */
  rows: { prop: string; label: string; options: Opt[] };
  /** Columns: interaction states, or another prop. */
  cols: { kind: 'state'; states: string[] } | { kind: 'prop'; prop: string; label: string; options: Opt[] };
  /** Props applied to every cell. */
  fixed?: Props;
}

export interface Measure { label: string; prop: string; target?: string }

export type Control =
  | { kind: 'select'; prop: string; label: string; options: Opt[] }
  | { kind: 'toggle'; prop: string; label: string }
  | { kind: 'text'; prop: string; label: string }
  | { kind: 'number'; prop: string; label: string; min?: number; max?: number }
  | { kind: 'icon'; prop: string; label: string }
  | { kind: 'state'; label: string; states: string[] };

export interface DocModel {
  id: string;
  name: string;
  level: 'atom' | 'molecule' | 'organism';
  description: string;
  /** Component name used in generated code. */
  component: string;
  exports: string[];
  /** Prop interfaces for the API table (extracted from TypeScript at build). */
  api: string[];
  mui: string;
  figma?: { page: string; node?: string; note?: string };
  /** Base props for every render (sample label etc.). */
  defaults: Props;
  /** Prop rendered as children in code and preview. */
  childrenProp?: string;
  render: (p: Props) => React.ReactNode;
  /** Maps docs-only axes (e.g. checked: 'indeterminate') to the component's real props for generated code. */
  toProps?: (p: Props) => Props;
  matrices: Matrix[];
  sizes?: { prop: string; options: Opt[]; measure: Measure[]; fixed?: Props };
  configurations?: { title: string; description?: string; items: Array<{ label: string; description: string; props: Props; render?: () => React.ReactNode; code?: string }> };
  playground: Control[];
  usage: { anatomy: Array<[string, string]>; when: string[]; whenNot?: string[]; dos: string[]; donts: string[]; accessibility: string[] };
  /** Full-width organisms (bars, tables, page sections): examples get their own full-width row and the playground preview stretches. */
  wide?: boolean;
  /** Figma values that differ from the product, kept visible until the design lead decides. */
  conflicts?: Array<{ item: string; figma: string; product: string; kept: string }>;
}

/** Props for one matrix cell. */
export function cellProps(model: DocModel, m: Matrix, row: Opt, col: Opt | string): Props {
  const base: Props = { ...model.defaults, ...m.fixed, [m.rows.prop]: row.value, ...(row.props || {}) };
  if (m.cols.kind === 'state') return { ...base, ...STATE_PROPS[col as string] };
  const c = col as Opt; return { ...base, [m.cols.prop]: c.value, ...(c.props || {}) };
}

/** JSX for a props object, omitting defaults the component already has. */
export function toJsx(model: DocModel, p: Props, omit: Props = {}): string {
  const attrs: string[] = []; let children = '';
  for (const [k, v] of Object.entries(model.toProps ? model.toProps(p) : p)) {
    if (k === 'forceState' || v === undefined || v === null || v === '' || v === false) continue;
    if (k === model.childrenProp) { children = String(v); continue; }
    if (omit[k] === v) continue;
    if (v === true) attrs.push(k);
    else if (typeof v === 'number') attrs.push(`${k}={${v}}`);
    else if (typeof v === 'string' && /^\{.*\}$/.test(v)) attrs.push(`${k}=${v}`); // '{options}' prints as an expression
    else if (typeof v === 'string') attrs.push(`${k}="${v}"`);
    else attrs.push(`${k}={${JSON.stringify(v)}}`);
  }
  const open = `<${model.component}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  return children ? `${open}>${children}</${model.component}>` : `${open} />`;
}
