/**
 * @lumberfi/theme: the Lumber MUI theme, generated from @lumberfi/tokens.
 *
 * Two jobs:
 * 1. Style MUI's own variants (contained, outlined, text, sizes, colours) so any MUI component already in the
 *    product picks up the Lumber look as soon as the theme is installed. This is the migration path.
 * 2. Style the extra appearances and sizes the @lumberfi/ui wrappers add through data attributes
 *    (data-lds-size="xs", data-lds-appearance="link"...). Wrappers never style anything themselves.
 *
 * Every value is a token. Palette entries use the token's hex value (MUI derives contrast and alpha from it);
 * component overrides use the token's CSS variable, so the theme and tokens.css can never disagree.
 * Light mode only (v2 scope).
 */
import { createElement } from 'react';
import { createTheme, Theme, ThemeOptions, CSSObject } from '@mui/material/styles';
import { tokens, palette as ramp } from '../../tokens/src/tokens';
export { tokens, ramp };
import type {} from '@mui/x-date-pickers/themeAugmentation';
import type {} from '@mui/x-date-pickers-pro/themeAugmentation';
import type {} from '@mui/x-data-grid-premium/themeAugmentation';

/** The Lumber checkbox box (same markup as the Checkbox atom), as plain elements so the theme needs no JSX. */
export const LDS_CBX = (mark?: 'check' | 'dash') => createElement('span', { className: 'lds-cbx', 'aria-hidden': true },
  mark ? createElement('svg', { viewBox: '0 0 12 12', width: 12, height: 12, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
    createElement('path', { d: mark === 'dash' ? 'M2.5 6h7' : 'm2.5 6.2 2.3 2.3 4.7-5' })) : null);
/** A token's raw value: for places CSS variables cannot go (container query conditions, MUI palette). Throws on unknown names. */
export const hex = (name: string) => { const t = tokens[name]; if (!t) throw new Error(`Unknown token: ${name}`); return t.value; };
/** CSS variable reference for a token. */
export const tv = (name: string) => { if (!tokens[name]) throw new Error(`Unknown token: ${name}`); return `var(--lds-${name.replace(/\./g, '-')})`; };

export const focusOutline = { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` };
export const shadowXs = tv('elevation.shadow.xs');

/** MUI requires 25 shadow steps. Lumber has six; the rest repeat the largest. */
export function shadowScale(): Theme['shadows'] {
  const s = ['none', hex('elevation.shadow.xs'), hex('elevation.shadow.sm'), hex('elevation.shadow.raised'), hex('elevation.shadow.md'), hex('elevation.shadow.overlay'), hex('elevation.shadow.lg')];
  while (s.length < 25) s.push(hex('elevation.shadow.lg'));
  return s as Theme['shadows'];
}

export const SANS = hex('font.family.sans');

/** One rule per state: matches the real state and the docs-only forced state (data-lds-state), so they can never drift. */
export const S = {
  hover: '&:hover:not(.Mui-disabled), &[data-lds-state="hover"]',
  pressed: '&:active:not(.Mui-disabled), &[data-lds-state="pressed"]',
  focus: '&.Mui-focusVisible, &[data-lds-state="focus"]',
};
export const look = (base: object, hover: object, pressed: object = hover, disabled: object = {}) => ({ ...base, [S.hover]: hover, [S.pressed]: pressed, '&.Mui-disabled': { boxShadow: 'none', ...disabled } });
/** Button looks per Figma hierarchy (values reconciled with the product prototypes; see RECONCILIATION.md). */
export const BTN = {
  primary: look({ background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold'), color: tv('color.text.inverse'), boxShadow: tv('elevation.shadow.xs') },
    { background: tv('color.background.brand.bold.hovered'), borderColor: tv('color.background.brand.bold.hovered') },
    { background: tv('color.background.brand.bold.pressed'), borderColor: tv('color.background.brand.bold.pressed') },
    { background: tv('color.background.brand.bold.disabled'), borderColor: tv('color.background.brand.bold.disabled'), color: tv('color.text.inverse') }),
  primaryDanger: look({ background: tv('color.background.danger.bold'), borderColor: tv('color.background.danger.bold'), color: tv('color.text.inverse') },
    { background: tv('color.background.danger.bold.hovered'), borderColor: tv('color.background.danger.bold.hovered') }, undefined,
    { background: tv('color.background.danger.bold.disabled'), borderColor: tv('color.background.danger.bold.disabled'), color: tv('color.text.inverse') }),
  secondaryGray: look({ background: tv('elevation.surface'), borderColor: tv('color.border.bold'), color: tv('color.text.subtle'), boxShadow: tv('elevation.shadow.xs') },
    { background: tv('color.background.neutral.subtle'), color: tv('color.text') }, { background: tv('color.background.neutral'), color: tv('color.text') },
    { color: tv('color.text.disabled'), borderColor: tv('color.border'), background: tv('elevation.surface') }),
  secondaryColor: look({ background: tv('elevation.surface'), borderColor: tv('color.border.selected'), color: tv('color.text.brand'), boxShadow: tv('elevation.shadow.xs') },
    { background: tv('color.background.brand.subtlest'), color: tv('color.text.selected') }, { background: tv('color.background.selected'), color: tv('color.text.selected') },
    { color: tv('color.text.disabled'), borderColor: tv('color.border'), background: tv('elevation.surface') }),
  secondaryDanger: look({ background: tv('elevation.surface'), borderColor: tv('color.border.danger.bold'), color: tv('color.text.danger') },
    { background: tv('color.background.danger'), color: tv('color.text.danger') }, undefined, { color: tv('color.text.disabled'), borderColor: tv('color.border') }),
  tertiaryGray: look({ background: 'transparent', color: tv('color.text.subtlest'), boxShadow: 'none' },
    { background: tv('color.background.neutral.subtle'), color: tv('color.text.subtle') }, { background: tv('color.background.neutral'), color: tv('color.text.subtle') }, { color: tv('color.text.disabled') }),
  tertiaryColor: look({ background: 'transparent', color: tv('color.text.brand'), boxShadow: 'none' },
    { background: tv('color.background.brand.subtlest'), color: tv('color.text.selected') }, { background: tv('color.background.selected'), color: tv('color.text.selected') }, { color: tv('color.text.disabled') }),
  tertiaryDanger: look({ background: 'transparent', color: tv('color.text.danger'), boxShadow: 'none' }, { background: tv('color.background.danger'), color: tv('color.text.danger') }, undefined, { color: tv('color.text.disabled') }),
  linkColor: look({ background: 'transparent', color: tv('color.link') }, { background: 'transparent', color: tv('color.link.pressed'), textDecoration: 'underline' }, undefined, { color: tv('color.text.disabled') }),
  linkGray: look({ background: 'transparent', color: tv('color.text.subtlest') }, { background: 'transparent', color: tv('color.text'), textDecoration: 'underline' }, undefined, { color: tv('color.text.disabled') }),
  linkDanger: look({ background: 'transparent', color: tv('color.text.danger') }, { background: 'transparent', color: tv('color.background.danger.bold.hovered'), textDecoration: 'underline' }, undefined, { color: tv('color.text.disabled') }),
};
/** Badge colours: semantic (status) and categorical (Figma decorative ramps). Each sets fill, border, text, dot and solid. */
export const bc = (bg: string, bd: string, fg: string, dot: string, solid: string) => ({ '--b-bg': bg, '--b-bd': bd, '--b-fg': fg, '--b-dot': dot, '--b-solid': solid });
export const cat = (r: string, boldStep = 600) => ({ ...bc(tv(`palette.${r}.50`), tv(`palette.${r}.200`), tv(`palette.${r}.700`), tv(`palette.${r}.500`), tv(`palette.${r}.600`)), '--b-bold': tv(`palette.${r}.${boldStep}`) });
/** Bold badges carry white text: the fill steps to 700 wherever 600 is under 4.5:1 (measured in tests/a11y). */
export const BADGE_COLORS = {
  ...bc(tv('color.background.neutral.subtle'), tv('color.border'), tv('color.text.subtle'), tv('color.icon.subtlest'), tv('color.icon')), '--b-bold': 'initial',
  '&[data-lds-color="information"]': bc(tv('color.background.information'), tv('color.border.information'), tv('color.text.information'), tv('color.icon.information'), tv('color.background.brand.bold')),
  '&[data-lds-color="success"]': { ...bc(tv('color.background.success'), tv('color.border.success'), tv('color.text.success'), tv('color.background.success.bold'), tv('color.icon.success')), '--b-bold': tv('color.text.success') },
  '&[data-lds-color="warning"]': { ...bc(tv('color.background.warning'), tv('color.border.warning'), tv('color.text.warning'), tv('color.icon.warning'), tv('color.icon.warning')), '--b-bold': tv('color.text.warning') },
  '&[data-lds-color="danger"]': bc(tv('color.background.danger'), tv('color.border.danger'), tv('color.text.danger'), tv('color.icon.danger'), tv('color.background.danger.bold')),
  '&[data-lds-color="discovery"]': bc(tv('color.background.discovery'), tv('color.border.discovery'), tv('color.text.discovery'), tv('color.icon.discovery'), tv('color.icon.discovery')),
  '&[data-lds-color="blue-light"]': cat('blue-light', 700), '&[data-lds-color="indigo"]': cat('indigo'), '&[data-lds-color="pink"]': cat('pink', 700),
  '&[data-lds-color="orange"]': cat('orange', 700), '&[data-lds-color="gray-blue"]': cat('gray-blue'),
};


/** Button sizes (Figma + product): xs 32 · sm 36 · md 40 · lg 44 · xl 48. Horizontal padding 12 / 14 / 16 / 18 / 20; lg and xl use 1rem text. */
export const buttonSizes = {
  // data-lds-size wins over MUI's own size classes (xs and sm both map to MUI "small").
  '&[data-lds-size="xs"]': { minHeight: tv('size.control.xsmall'), padding: `${tv('space.0625')} ${tv('space.150')}`, fontSize: `${tv('font.size.md')}` },
  '&[data-lds-size="sm"], &.MuiButton-sizeSmall:not([data-lds-size])': { minHeight: tv('size.control.compact'), padding: `${tv('space.0875')} ${tv('space.175')}`, fontSize: `${tv('font.size.md')}` },
  '&[data-lds-size="md"], &.MuiButton-sizeMedium:not([data-lds-size])': { minHeight: tv('size.control'), padding: `${tv('space.1125')} ${tv('space.200')}` },
  '&[data-lds-size="lg"], &.MuiButton-sizeLarge:not([data-lds-size])': { minHeight: tv('size.control.large'), padding: `${tv('space.1125')} ${tv('space.225')}`, fontSize: `${tv('font.size.lg')}`, lineHeight: `${tv('font.line-height.md')}` },
  '&[data-lds-size="xl"]': { minHeight: tv('size.control.xlarge'), padding: `${tv('space.1375')} ${tv('space.250')}`, fontSize: `${tv('font.size.lg')}`, lineHeight: `${tv('font.line-height.md')}` },
};

/* ---------------- Field box: text fields, select triggers and picker triggers share one look ----------------
 * Product values (RECONCILIATION): sm 36 / md 40 / lg 48, 0.75rem inset, slate border, xs shadow, brand border + pale 0.25rem ring on focus,
 * #fda29b error border. Selectors cover MUI's own classes (OutlinedInput) and the Lumber trigger classes (.lds-fieldbox),
 * plus the docs-only forced states, so every field type is styled by the same rules. */
export const FIELD_TEXT: CSSObject = { font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') };
export const FIELD: CSSObject = {
  display: 'flex', alignItems: 'center', gap: `${tv('space.100')}`, boxSizing: 'border-box', minHeight: tv('size.field'), padding: `0 ${tv('space.150')}`, minWidth: 0,
  background: tv('elevation.surface'), border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'), boxShadow: tv('elevation.shadow.xs'),
  ...FIELD_TEXT, textAlign: 'left', cursor: 'text', transition: `border-color ${tv('motion.duration.fast')}, box-shadow ${tv('motion.duration.fast')}`,
  '&[data-lds-size="sm"]': { minHeight: tv('size.field.compact') },
  '&[data-lds-size="lg"]': { minHeight: tv('size.field.large'), padding: `0 ${tv('space.175')}` },
  '&:hover:not(.Mui-disabled):not(.Mui-focused):not(.is-open):not(:disabled):not(.is-disabled), &[data-lds-state="hover"]': { borderColor: tv('color.border.input.hovered') },
  '&.Mui-focused, &:focus-visible, &.is-open, &[data-lds-state="focus"]': { outline: 'none', borderColor: tv('color.border.focused'), boxShadow: `${tv('elevation.shadow.xs')}, ${tv('focus.ring')}` },
  '&.Mui-error, &.is-error': { borderColor: tv('color.border.danger.bold') },
  '&.Mui-error.Mui-focused, &.is-error:focus-visible, &.is-error.is-open, &.is-error[data-lds-state="focus"]': { borderColor: tv('color.border.danger.bold'), boxShadow: `${tv('elevation.shadow.xs')}, ${tv('focus.ring.danger')}` },
  '&.Mui-disabled, &:disabled, &.is-disabled': { background: tv('color.background.neutral.subtle'), boxShadow: 'none', color: tv('color.text.disabled'), cursor: 'not-allowed' },
  '&.is-readonly': { background: tv('color.background.neutral.subtle'), boxShadow: 'none' },
};
/** Field messages are 0.8125rem (product); errors and warnings carry an icon and medium weight. */
export const FIELD_MSG: CSSObject = { margin: 0, display: 'flex', alignItems: 'flex-start', gap: `${tv('space.075')}`, fontFamily: SANS, fontSize: `${tv('font.size.sm')}`, lineHeight: tv('font.line-height.body'), fontWeight: tv('font.weight.regular'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest') };
export const FIELD_LABEL: CSSObject = { display: 'flex', alignItems: 'center', gap: `${tv('space.050')}`, font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'),
  '&.Mui-focused, &.Mui-error, &.Mui-disabled': { color: tv('color.text.subtle') } };
/** Menus: select popups, dropdown menus, autocomplete. Product: 0.375rem gap below the trigger, slate border, overlay shadow, 0.375rem list padding. */
export const MENU_PAPER: CSSObject = { background: tv('elevation.surface'), border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), boxShadow: tv('elevation.shadow.overlay'), overflow: 'hidden' };
export const MENU_OPTION: CSSObject = { display: 'flex', alignItems: 'center', gap: `${tv('space.125')}`, minHeight: 'auto', padding: `${tv('space.125')}`, borderRadius: `${tv('radius.small-medium')}`, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), cursor: 'pointer',
  '&.Mui-focused, &.Mui-focusVisible, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') },
  '&[aria-selected="true"]': { background: tv('color.background.brand.subtlest'), color: tv('color.text.selected') },
  '&[aria-selected="true"].Mui-focused': { background: tv('color.background.selected') },
  '&[aria-disabled="true"], &.Mui-disabled': { opacity: 1, color: tv('color.text.disabled'), cursor: 'not-allowed' } };


/** One component's share of the theme: global class rules (CssBaseline) and MUI component overrides. */
export interface ComponentStyles { global?: Record<string, unknown>; components?: ThemeOptions['components'] }
