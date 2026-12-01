/** Shared demo data and helpers for the fields docs (moved from models/fields.tsx). */
import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
export const P = (p: Props): any => p;
export const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
/** Sample width in rem (fields fill their container). */
export const W = (n: React.ReactNode, w = 17.5) => <div style={{ width: `${w}rem` }}>{n}</div>;

export const FIELD_SIZES: Opt[] = [
  { value: 'sm', label: 'sm · 2.25rem', description: 'Filter bars, toolbars, table cells.' },
  { value: 'md', label: 'md · 2.5rem', description: 'Default: forms, panels, modals.' },
  { value: 'lg', label: 'lg · 3rem', description: 'Prominent modal forms only.' },
];
export const VALUE_ROWS: Opt[] = [
  { value: 'placeholder', label: 'Placeholder', description: 'Empty, showing the hint text.' },
  { value: 'filled', label: 'Filled', description: 'Has a value.' },
];
export const FIELD_STATES = ['default', 'hover', 'focus', 'error', 'disabled'];
export const FIELD_MEASURE = [{ label: 'Height', prop: 'height', target: '.MuiOutlinedInput-root, .lds-fieldbox' }, { label: 'Padding (x)', prop: 'padding-left', target: '.MuiOutlinedInput-root, .lds-fieldbox' }, { label: 'Text', prop: 'font-size', target: 'input, .lds-fieldbox__value' }];
export const FIELD_CONFLICTS = [
  { item: 'Height', figma: 'sm about 2.375rem / md about 2.75rem (padding + line height)', product: 'sm 36 / md 40 / lg 3rem', kept: 'Product' },
  { item: 'Value text', figma: '1rem regular', product: '0.875rem medium (placeholder 0.875rem regular)', kept: 'Product' },
  { item: 'Focus', figma: 'Grey 0.25rem ring (#e0e0e0)', product: 'Brand border + pale 0.25rem ring #f5f8ff', kept: 'Product' },
  { item: 'Hint text', figma: '0.875rem grey-600', product: '0.8125rem slate', kept: 'Product' },
];
export const PEOPLE: UI.SelectOption[] = [
  { value: 'olivia', label: 'Olivia Rhye', meta: '@olivia', avatar: { name: 'Olivia Rhye' } }, { value: 'phoenix', label: 'Phoenix Baker', meta: '@phoenix', avatar: { name: 'Phoenix Baker' } },
  { value: 'lana', label: 'Lana Steiner', meta: '@lana', avatar: { name: 'Lana Steiner' } }, { value: 'demi', label: 'Demi Wilkinson', meta: '@demi', avatar: { name: 'Demi Wilkinson' } },
  { value: 'candice', label: 'Candice Wu', meta: '@candice', avatar: { name: 'Candice Wu' } }, { value: 'natali', label: 'Natali Craig', meta: '@natali', avatar: { name: 'Natali Craig' } },
];
export const SAMPLE: UI.SelectOption[] = [
  { value: 'one', label: 'Option one' }, { value: 'two', label: 'Option two' }, { value: 'three', label: 'Option three' },
  { value: 'four', label: 'Option four' }, { value: 'five', label: 'Option five' }, { value: 'six', label: 'Option six', disabled: true },
];
export const STATUSES: UI.SelectOption[] = [
  { value: 'active', label: 'Active', dot: 'success' }, { value: 'pending', label: 'Pending', dot: 'warning' }, { value: 'inactive', label: 'Inactive', dot: 'neutral' }, { value: 'failed', label: 'Failed', dot: 'danger' },
];
export const GROUPED: UI.SelectOption[] = [
  { value: 'reg', label: 'Regular', group: 'Earnings' }, { value: 'ot', label: 'Overtime', group: 'Earnings' }, { value: 'bonus', label: 'Bonus', group: 'Earnings' },
  { value: '401k', label: '401(k)', group: 'Deductions' }, { value: 'med', label: 'Medical', group: 'Deductions' },
];
export const OPTION_SETS: Record<string, UI.SelectOption[]> = { sample: SAMPLE, people: PEOPLE, statuses: STATUSES, grouped: GROUPED };

/* ---------------------------------------------------------------- Field */

/* ---------------------------------------------------------------- Text field */

/* ---------------------------------------------------------------- Select */

/* ---------------------------------------------------------------- Date picker */
export function PickerDemo({ kind, ...p }: Props & { kind: 'date' | 'range' | 'time' }) {
  if (kind === 'range') return <UI.DateRangePicker {...P(p)} />;
  if (kind === 'time') return <UI.TimePicker {...P(p)} />;
  return <UI.DatePicker {...P(p)} />;
}
export const PICKER_STATES = FIELD_STATES;



/* ---------------------------------------------------------------- File upload */
export function UploadDemo(p: Props & { demo?: string }) {
  const presets: Record<string, UI.UploadedFile[]> = {
    empty: [],
    uploading: [{ id: '1', name: 'W-4 2026.pdf', size: 204800, progress: 40 }],
    done: [{ id: '1', name: 'W-4 2026.pdf', size: 204800 }, { id: '2', name: 'timesheet-oct.csv', size: 48200 }],
    failed: [{ id: '1', name: 'W-4 2026.pdf', size: 204800, error: 'Upload failed, please try again' }],
  };
  const [files, setFiles] = useState<UI.UploadedFile[]>(presets[p.demo || 'empty'] ?? []);
  const { demo: _d, ...r } = p;
  return <div style={{ width: '23.75rem' }}><UI.FileUpload {...P(r)} files={files} onRemove={id => setFiles(f => f.filter(x => x.id !== id))} onRetry={id => setFiles(f => f.map(x => x.id === id ? { ...x, error: undefined, progress: 10 } : x))}
    onFiles={list => setFiles(f => [...f, ...list.map((x, i) => ({ id: `${Date.now()}-${i}`, name: x.name, size: x.size, progress: 0 }))])} /></div>;
}

