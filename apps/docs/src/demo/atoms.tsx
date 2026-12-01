/** Shared demo data and helpers for the atoms docs (moved from models/atoms.tsx). */
import React from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
export const P = (p: Props): any => p;

/* ---------------------------------------------------------------- shared option lists */
export const HIERARCHIES: Opt[] = [
  { value: 'primary', label: 'Primary', description: 'The one main action in a region: Submit, Save, Approve.' },
  { value: 'secondary-gray', label: 'Secondary gray', description: 'Every other action next to a primary: Cancel, Export, Save draft.' },
  { value: 'secondary-color', label: 'Secondary color', description: 'A blue outlined alternative when an action needs more weight than gray.' },
  { value: 'tertiary-gray', label: 'Tertiary gray', description: 'Low-emphasis actions with no border: toolbar tools, Clear.' },
  { value: 'tertiary-color', label: 'Tertiary color', description: 'Low-emphasis brand action with no border: Add row.' },
  { value: 'link-color', label: 'Link color', description: 'An action that reads as text inside content: View history.' },
  { value: 'link-gray', label: 'Link gray', description: 'A quiet text action: Reset all.' },
];
export const BTN_SIZES: Opt[] = [
  { value: 'xs', label: 'xs · 2rem', description: 'Actions inside table rows.' }, { value: 'sm', label: 'sm · 2.25rem', description: 'Toolbars and filter bars.' },
  { value: 'md', label: 'md · 2.5rem', description: 'Default.' }, { value: 'lg', label: 'lg · 2.75rem', description: 'The single prominent action on a page.' },
  { value: 'xl', label: 'xl · 3rem', description: 'Hero CTAs, empty states.' },
];
export const ICON_OPTS: Opt[] = [{ value: '', label: 'None' }];
export const BADGE_STATUS: Opt[] = [
  { value: 'neutral', label: 'Neutral', description: 'Draft, inactive, ended.' }, { value: 'information', label: 'Information', description: 'In review, processing, scheduled.' },
  { value: 'success', label: 'Success', description: 'Approved, paid, active.' }, { value: 'warning', label: 'Warning', description: 'Pending, needs attention, rejected by a person.' },
  { value: 'danger', label: 'Danger', description: 'Errors only: failed, blocked.' }, { value: 'discovery', label: 'Discovery', description: 'Overridden or unusual: Different, time off types.' },
];
export const BADGE_CATEGORY: Opt[] = [
  { value: 'blue-light', label: 'Blue light', description: 'Category colour, no status meaning.' }, { value: 'indigo', label: 'Indigo', description: 'Category colour.' },
  { value: 'pink', label: 'Pink', description: 'Category colour.' }, { value: 'orange', label: 'Orange', description: 'Category colour.' }, { value: 'gray-blue', label: 'Gray blue', description: 'Category colour.' },
];
export const BADGE_VARIANTS: Opt[] = [
  { value: 'subtle', label: 'Subtle', description: 'Tinted fill and border. Default for statuses (Figma Pill color / Badge color).' },
  { value: 'outline', label: 'Outline', description: 'Border only, for lighter emphasis (Figma Pill outline).' },
  { value: 'bold', label: 'Bold', description: 'Solid fill for counts and alerts that must stand out.' },
  { value: 'modern', label: 'Modern', description: 'White with a coloured dot, square: dense tables (Figma Badge modern).' },
];
export const TONES: Opt[] = ['information', 'success', 'warning', 'danger', 'neutral', 'brand'].map(t => ({ value: t, label: t[0].toUpperCase() + t.slice(1) }));
export const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });

/* ---------------------------------------------------------------- Button */

/* ---------------------------------------------------------------- Icon button */

/* ---------------------------------------------------------------- Badge */

/* ---------------------------------------------------------------- Checkbox */

/* ---------------------------------------------------------------- Radio */

/* ---------------------------------------------------------------- Toggle */

/* ---------------------------------------------------------------- Avatar */
export const AV_SIZES: Opt[] = [{ value: 'xs', label: 'xs · 24' }, { value: 'sm', label: 'sm · 32' }, { value: 'md', label: 'md · 40' }, { value: 'lg', label: 'lg · 48' }, { value: 'xl', label: 'xl · 56' }, { value: '2xl', label: '2xl · 64' }];

/* ---------------------------------------------------------------- Link */

/* ---------------------------------------------------------------- Tooltip */

/* ---------------------------------------------------------------- Progress, spinner, skeleton */

/* ---------------------------------------------------------------- Status dot, divider, featured icon */

