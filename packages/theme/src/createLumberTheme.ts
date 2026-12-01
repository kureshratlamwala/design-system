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
import type {} from '@mui/x-date-pickers/themeAugmentation';
import type {} from '@mui/x-date-pickers-pro/themeAugmentation';
import type {} from '@mui/x-data-grid-premium/themeAugmentation';

/** The Lumber checkbox box (same markup as the Checkbox atom), as plain elements so the theme needs no JSX. */
const LDS_CBX = (mark?: 'check' | 'dash') => createElement('span', { className: 'lds-cbx', 'aria-hidden': true },
  mark ? createElement('svg', { viewBox: '0 0 12 12', width: 12, height: 12, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
    createElement('path', { d: mark === 'dash' ? 'M2.5 6h7' : 'm2.5 6.2 2.3 2.3 4.7-5' })) : null);
/** A token's raw value: for places CSS variables cannot go (container query conditions, MUI palette). Throws on unknown names. */
const hex = (name: string) => { const t = tokens[name]; if (!t) throw new Error(`Unknown token: ${name}`); return t.value; };
/** CSS variable reference for a token. */
export const tv = (name: string) => { if (!tokens[name]) throw new Error(`Unknown token: ${name}`); return `var(--lds-${name.replace(/\./g, '-')})`; };

const focusOutline = { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` };
const shadowXs = tv('elevation.shadow.xs');

/** MUI requires 25 shadow steps. Lumber has six; the rest repeat the largest. */
function shadowScale(): Theme['shadows'] {
  const s = ['none', hex('elevation.shadow.xs'), hex('elevation.shadow.sm'), hex('elevation.shadow.raised'), hex('elevation.shadow.md'), hex('elevation.shadow.overlay'), hex('elevation.shadow.lg')];
  while (s.length < 25) s.push(hex('elevation.shadow.lg'));
  return s as Theme['shadows'];
}

const SANS = hex('font.family.sans');

/** One rule per state: matches the real state and the docs-only forced state (data-lds-state), so they can never drift. */
export const S = {
  hover: '&:hover:not(.Mui-disabled), &[data-lds-state="hover"]',
  pressed: '&:active:not(.Mui-disabled), &[data-lds-state="pressed"]',
  focus: '&.Mui-focusVisible, &[data-lds-state="focus"]',
};
const look = (base: object, hover: object, pressed: object = hover, disabled: object = {}) => ({ ...base, [S.hover]: hover, [S.pressed]: pressed, '&.Mui-disabled': { boxShadow: 'none', ...disabled } });
/** Button looks per Figma hierarchy (values reconciled with the product prototypes; see RECONCILIATION.md). */
const BTN = {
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
const bc = (bg: string, bd: string, fg: string, dot: string, solid: string) => ({ '--b-bg': bg, '--b-bd': bd, '--b-fg': fg, '--b-dot': dot, '--b-solid': solid });
const cat = (r: string, boldStep = 600) => ({ ...bc(tv(`palette.${r}.50`), tv(`palette.${r}.200`), tv(`palette.${r}.700`), tv(`palette.${r}.500`), tv(`palette.${r}.600`)), '--b-bold': tv(`palette.${r}.${boldStep}`) });
/** Bold badges carry white text: the fill steps to 700 wherever 600 is under 4.5:1 (measured in tests/a11y). */
const BADGE_COLORS = {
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
const buttonSizes = {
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
const FIELD_TEXT: CSSObject = { font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') };
const FIELD: CSSObject = {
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
const FIELD_MSG: CSSObject = { margin: 0, display: 'flex', alignItems: 'flex-start', gap: `${tv('space.075')}`, fontFamily: SANS, fontSize: `${tv('font.size.sm')}`, lineHeight: tv('font.line-height.body'), fontWeight: tv('font.weight.regular'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest') };
const FIELD_LABEL: CSSObject = { display: 'flex', alignItems: 'center', gap: `${tv('space.050')}`, font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'),
  '&.Mui-focused, &.Mui-error, &.Mui-disabled': { color: tv('color.text.subtle') } };
/** Menus: select popups, dropdown menus, autocomplete. Product: 0.375rem gap below the trigger, slate border, overlay shadow, 0.375rem list padding. */
const MENU_PAPER: CSSObject = { background: tv('elevation.surface'), border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), boxShadow: tv('elevation.shadow.overlay'), overflow: 'hidden' };
const MENU_OPTION: CSSObject = { display: 'flex', alignItems: 'center', gap: `${tv('space.125')}`, minHeight: 'auto', padding: `${tv('space.125')}`, borderRadius: `${tv('radius.small-medium')}`, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), cursor: 'pointer',
  '&.Mui-focused, &.Mui-focusVisible, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') },
  '&[aria-selected="true"]': { background: tv('color.background.brand.subtlest'), color: tv('color.text.selected') },
  '&[aria-selected="true"].Mui-focused': { background: tv('color.background.selected') },
  '&[aria-disabled="true"], &.Mui-disabled': { opacity: 1, color: tv('color.text.disabled'), cursor: 'not-allowed' } };

const options: ThemeOptions = {
  // MUI's default breakpoints (600/900/1200/1536) expressed in rem so media queries are rem too.
  breakpoints: { values: { xs: 0, sm: 37.5, md: 56.25, lg: 75, xl: 96 }, unit: 'rem' },
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: { main: hex('color.background.brand.bold'), dark: hex('color.background.brand.bold.hovered'), light: hex('color.background.selected.hovered'), contrastText: hex('color.text.inverse') },
    secondary: { main: hex('color.text.subtle'), dark: hex('color.text'), light: hex('color.border.bold'), contrastText: hex('color.text.inverse') },
    error: { main: hex('color.background.danger.bold'), dark: hex('color.background.danger.bold.hovered'), light: hex('color.border.danger'), contrastText: hex('color.text.inverse') },
    warning: { main: hex('color.icon.warning'), dark: hex('color.text.warning'), light: hex('color.border.warning'), contrastText: hex('color.text.inverse') },
    success: { main: hex('color.icon.success'), dark: hex('color.text.success'), light: hex('color.border.success'), contrastText: hex('color.text.inverse') },
    info: { main: hex('color.icon.information'), dark: hex('color.text.information'), light: hex('color.border.information'), contrastText: hex('color.text.inverse') },
    text: { primary: hex('color.text'), secondary: hex('color.text.subtle'), disabled: hex('color.text.disabled') },
    divider: hex('color.border'),
    background: { default: hex('elevation.surface.sunken'), paper: hex('elevation.surface') },
    grey: { 50: ramp.neutral[50], 100: ramp.neutral[100], 200: ramp.neutral[200], 300: ramp.neutral[300], 400: ramp.neutral[400], 500: ramp.neutral[500], 600: ramp.neutral[600], 700: ramp.neutral[700], 800: ramp.neutral[800], 900: ramp.neutral[900] },
    action: { hover: hex('color.background.neutral.subtle'), selected: hex('color.background.selected'), disabled: hex('color.text.disabled'), disabledBackground: hex('color.background.disabled'), focus: hex('color.background.selected') },
  },
  shape: { borderRadius: 8 },
  shadows: shadowScale(),
  spacing: (n: number) => `${n * 0.5}rem`, // 1 = 0.5rem, so MUI's spacing matches the space.100 step
  typography: {
    fontFamily: SANS,
    fontSize: 14,
    htmlFontSize: 16,
    fontWeightRegular: 400, fontWeightMedium: 500, fontWeightBold: 600,
    allVariants: { letterSpacing: '-0.02em' },
    h1: { font: hex('font.heading.xlarge') },
    h2: { font: hex('font.heading.large') },
    h3: { font: hex('font.heading.medium') },
    h4: { font: hex('font.heading.modal') },
    h5: { font: hex('font.heading.small') },
    h6: { font: hex('font.heading.xsmall') },
    body1: { font: hex('font.body') },
    body2: { font: hex('font.body.small') },
    subtitle1: { font: hex('font.body.large') },
    subtitle2: { font: hex('font.body.medium') },
    caption: { font: hex('font.body.small') },
    button: { fontSize: `${tv('font.size.md')}`, fontWeight: tv('font.weight.semibold'), lineHeight: `${tv('font.line-height.sm')}`, textTransform: 'none', letterSpacing: '-0.02em' },
  },
  zIndex: { appBar: Number(hex('layer.topbar')), drawer: Number(hex('layer.blanket')), modal: Number(hex('layer.modal')), snackbar: Number(hex('layer.toast')), tooltip: Number(hex('layer.tooltip')) },
  // Motion from tokens: MUI's Collapse, Fade, Grow, Slide, Drawer and Dialog use these durations and curves.
  transitions: (() => { const ms = (n: string) => parseInt(hex(n), 10); const fast = ms('motion.duration.fast'), med = ms('motion.duration.medium'), slow = ms('motion.duration.slow');
    return { duration: { shortest: fast, shorter: fast, short: med, standard: med, complex: slow, enteringScreen: slow, leavingScreen: med },
      easing: { easeInOut: hex('motion.easing.standard'), easeOut: hex('motion.easing.panel'), easeIn: hex('motion.easing.standard'), sharp: hex('motion.easing.standard') } }; })(),
  components: {
    MuiCssBaseline: { styleOverrides: { body: { fontFamily: SANS, letterSpacing: '-0.02em', WebkitFontSmoothing: 'antialiased', color: hex('color.text') },
      // The visually hidden native input of checkbox, radio and switch: the visible box or track shows focus instead.
      '.PrivateSwitchBase-input:focus-visible': { outline: 'none' },
      // Lumber triggers (Select, pickers) use the field box look on a <button>.
      '.lds-fieldbox': { ...FIELD, width: '100%', cursor: 'pointer', appearance: 'none', margin: 0 },
      '.lds-fieldbox__value': { flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      '.lds-fieldbox__value.is-placeholder': { color: tv('color.text.placeholder'), fontWeight: tv('font.weight.regular') },
      '.lds-fieldbox__icon': { display: 'inline-flex', flex: 'none', color: tv('color.text.placeholder'), transition: `transform ${tv('motion.duration.fast')}` },
      '.lds-fieldbox.is-open .lds-fieldbox__chev': { transform: 'rotate(180deg)' },
      '.lds-fieldbox:disabled .lds-fieldbox__value, .lds-fieldbox.is-disabled .lds-fieldbox__value': { color: tv('color.text.disabled') },
      '.lds-fieldbox__chips': { flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: `${tv('space.075')}`, overflow: 'hidden', padding: `${tv('space.050')} 0` },
      // Select popup: a menu with a search row above an Autocomplete listbox rendered in place.
      '.lds-menu': { ...MENU_PAPER, zIndex: tv('layer.dropdown'), marginTop: `${tv('space.075')} !important` },
      '.lds-menu__search': { display: 'flex', alignItems: 'center', gap: `${tv('space.100')}`, padding: `${tv('space.125')} ${tv('space.150')}`, borderBottom: `1px solid ${tv('color.border')}`, color: tv('color.text.placeholder') },
      '.lds-menu__search .MuiInputBase-root': { flex: 1, ...FIELD_TEXT, fontWeight: tv('font.weight.regular') },
      '.lds-menu__search .MuiInputBase-input': { padding: 0, height: 'auto', '&::placeholder': { color: tv('color.text.placeholder'), opacity: 1 } },
      '.lds-menu.is-static .lds-menu__search': { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', padding: 0, border: 0 },
      '.lds-menu .MuiAutocomplete-popperDisablePortal': { position: 'relative !important' as 'relative', transform: 'none !important', width: '100% !important', inset: 'auto !important' },
      '.lds-menu .MuiAutocomplete-paper': { boxShadow: 'none', border: 0, borderRadius: 0, margin: 0 },
      '.lds-opt__body': { flex: 1, minWidth: 0, display: 'flex', alignItems: 'baseline', gap: `${tv('space.100')}`, overflow: 'hidden' },
      '.lds-opt__label': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      '.lds-opt__meta': { flex: 'none', font: tv('font.body'), fontSize: `${tv('font.size.sm')}`, color: tv('color.text.subtlest') },
      '.lds-opt__tick': { display: 'inline-flex', flex: 'none', color: tv('color.text.brand') },
      '.lds-opt__dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, borderRadius: '50%', flex: 'none' },
      '.lds-opt .lds-cbx': { flex: 'none', display: 'grid', placeItems: 'center', width: `${tv('space.200')}`, height: `${tv('space.200')}`, borderRadius: tv('radius.small'), border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), color: tv('color.icon.inverse') },
      '.lds-opt[aria-selected="true"] .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold'), color: tv('color.text.inverse') },
      '.lds-opt[aria-checked="true"] .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold'), color: tv('color.text.inverse') },
      // Filter chip menu: the same paper and options as Select; multiple choice adds Clear / Apply.
      '.lds-fmenu': { width: `${tv('size.settings.label')}`, display: 'flex', flexDirection: 'column' },
      '.lds-fmenu__search': { padding: `${tv('space.100')} ${tv('space.100')} 0` },
      '.lds-fmenu__list': { maxHeight: `${tv('size.settings.label')}`, overflowY: 'auto' },
      '.lds-fmenu__empty': { padding: `${tv('space.125')} ${tv('space.150')}`, font: tv('font.body'), color: tv('color.text.subtlest') },
      '.lds-fmenu__foot': { display: 'flex', justifyContent: 'space-between', gap: tv('space.100'), padding: `${tv('space.100')}`, borderTop: `1px solid ${tv('color.border')}` },
      // Filter chips (product: blue text, "Label: value", count, clear)
      '.lds-fchips': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flexWrap: 'wrap' },
      '.lds-fchip': { display: 'inline-flex', alignItems: 'center', height: tv('size.control.compact'), maxWidth: `${tv('size.popover')}`, border: '1px solid transparent', borderRadius: tv('radius.medium'),
        font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.brand'),
        '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') },
        '&.is-active': { background: tv('color.background.selected'), borderColor: tv('color.border.brand.subtle') },
        '&.is-active:hover, &.is-active[data-lds-state="hover"]': { background: tv('color.background.selected.hovered') },
        '&.is-disabled': { color: tv('color.text.disabled'), pointerEvents: 'none' } },
      '.lds-fchip__main': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, height: '100%', minWidth: 0, padding: `0 ${tv('space.150')}`, border: 0, background: 'none', font: 'inherit', color: 'inherit', cursor: 'pointer', borderRadius: 'inherit' },
      '.lds-fchip.is-active .lds-fchip__main': { paddingRight: `${tv('space.075')}` },
      '.lds-fchip__label': { fontWeight: tv('font.weight.semibold'), whiteSpace: 'nowrap' },
      '.lds-fchip__value': { fontWeight: tv('font.weight.medium'), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0, maxWidth: `${tv('size.menu.min')}` },
      '.lds-fchip__count': { display: 'inline-grid', placeItems: 'center', minWidth: `${tv('space.250')}`, height: `${tv('space.250')}`, padding: `0 ${tv('space.050')}`, marginLeft: `${tv('space.025')}`, borderRadius: tv('radius.small'), background: tv('color.background.brand.bold'), color: tv('color.text.inverse'), font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), fontVariantNumeric: 'tabular-nums' },
      '.lds-fchip__clear': { display: 'grid', placeItems: 'center', width: `${tv('space.250')}`, height: `${tv('space.250')}`, marginRight: `${tv('space.100')}`, padding: 0, border: 0, borderRadius: tv('radius.small'), background: 'none', color: 'inherit', cursor: 'pointer', '&:hover': { background: tv('color.background.selected.hovered') } },
      '.lds-fchip button:focus-visible, .lds-fchip[data-lds-state="focus"] .lds-fchip__main': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
      '.lds-fchips__reset': { padding: `0 ${tv('space.100')}`, border: 0, background: 'none', font: tv('font.body.medium'), color: tv('color.text.subtlest'), cursor: 'pointer', '&:hover': { textDecoration: 'underline', color: tv('color.text') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, borderRadius: tv('radius.small') } },
      // Tags (Figma "Tags": sizes sm/md/lg, avatar, dot, count, close, checkbox)
      '.lds-tag': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.075')}`, maxWidth: '100%', height: `${tv('size.control.xxsmall')}`, padding: `0 ${tv('space.125')}`, boxSizing: 'border-box', border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.small-medium'),
        background: tv('elevation.surface'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'), whiteSpace: 'nowrap', verticalAlign: 'middle',
        '&[data-lds-size="sm"]': { height: `${tv('space.300')}`, padding: `0 ${tv('space.100')}`, fontSize: `${tv('font.size.xs')}`, gap: `${tv('space.050')}` },
        '&[data-lds-size="lg"]': { height: `${tv('size.control.xsmall')}`, padding: `0 ${tv('space.150')}` },
        '&.is-removable': { paddingRight: `${tv('space.050')}` }, '&.has-avatar': { paddingLeft: `${tv('space.050')}` },
        '&.is-selected, &[aria-pressed="true"]': { background: tv('color.background.selected'), borderColor: tv('color.border.brand.subtle'), color: tv('color.text.selected') },
        '&.is-more': { background: tv('color.background.neutral'), borderColor: 'transparent', fontWeight: tv('font.weight.semibold'), cursor: 'default' } },
      'button.lds-tag': { cursor: 'pointer', '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') }, '&.is-selected:hover, &[aria-pressed="true"]:hover': { background: tv('color.background.selected.hovered') },
        '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` }, '&:disabled': { color: tv('color.text.disabled'), cursor: 'not-allowed' } },
      '.lds-tag:has(.lds-tag__remove:focus-visible), span.lds-tag[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
      '.lds-tag__label': { color: tv('color.text.subtlest'), fontWeight: tv('font.weight.regular') },
      '.lds-tag__text': { overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 },
      '.lds-tag__dot': { width: `${tv('space.075')}`, height: `${tv('space.075')}`, borderRadius: '50%', flex: 'none' },
      '.lds-tag__count': { display: 'inline-grid', placeItems: 'center', minWidth: `${tv('space.225')}`, height: `${tv('space.225')}`, padding: `0 ${tv('space.050')}`, borderRadius: tv('radius.small'), background: tv('color.background.neutral'), font: tv('font.body.small'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
      '.lds-tag__remove': { display: 'grid', placeItems: 'center', width: `${tv('space.250')}`, height: `${tv('space.250')}`, flex: 'none', padding: 0, border: 0, borderRadius: tv('radius.small'), background: 'none', color: tv('color.icon.subtlest'), cursor: 'pointer', '&:hover': { background: tv('color.background.neutral'), color: tv('color.text') }, '&:focus-visible': { outline: 'none' } },
      '.lds-tag .lds-cbx': { display: 'grid', placeItems: 'center', width: `${tv('space.175')}`, height: `${tv('space.175')}`, borderRadius: tv('radius.xsmall'), border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), color: tv('color.icon.inverse') },
      '.lds-tag[aria-pressed="true"] .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold') },
      '.lds-tags': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flexWrap: 'wrap', minWidth: 0, '&.is-single': { flexWrap: 'nowrap', overflow: 'hidden' }, '&.is-end': { justifyContent: 'flex-end' } },
      '.lds-tags__clear': { padding: `0 ${tv('space.050')}`, border: 0, background: 'none', font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.link'), cursor: 'pointer', whiteSpace: 'nowrap', '&:hover': { color: tv('color.link.pressed'), textDecoration: 'underline' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, borderRadius: tv('radius.small') } },
      // Pagination layout (MUI Pagination draws the page buttons)
      '.lds-pagination': { containerType: 'inline-size', containerName: 'lds-pagination' },
      '.lds-pagination__inner': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${tv('space.200')}`, flexWrap: 'wrap', padding: `${tv('space.150')} ${tv('space.200')}`, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest') },
      '.lds-pagination__info': { display: 'flex', alignItems: 'center', gap: `${tv('space.300')}`, fontVariantNumeric: 'tabular-nums' },
      '.lds-pagination__size': { display: 'flex', alignItems: 'center', gap: `${tv('space.100')}`, '& .lds-field': { width: `${tv('space.1000')}` } },
      '.lds-pagination__status': { display: 'none', padding: `0 ${tv('space.100')}`, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
      [`@container lds-pagination (width < ${hex('component.pagination.split')})`]: { '.lds-pagination .MuiPaginationItem-page, .lds-pagination .MuiPaginationItem-ellipsis': { display: 'none' }, '.lds-pagination__status': { display: 'inline' }, '.lds-pagination__size-text': { display: 'none' } },
      '.lds-pagination--minimal .lds-pagination__inner': { justifyContent: 'center' },
      // Stepper dots (product: 1.5rem, numbers → checks)
      '.lds-step__dot': { display: 'grid', placeItems: 'center', width: `${tv('space.300')}`, height: `${tv('space.300')}`, flex: 'none', boxSizing: 'border-box', borderRadius: '50%', border: `${tv('border.width.medium')} solid ${tv('color.border')}`,
        background: tv('elevation.surface'), font: tv('font.body.medium'), color: tv('color.text.placeholder'), fontVariantNumeric: 'tabular-nums',
        '&.is-current': { borderColor: tv('color.border.selected'), color: tv('color.text.brand'), background: tv('color.background.neutral.subtle'), boxShadow: `0 0 0 ${tv('space.050')} ${tv('color.background.selected')}` },
        '&.is-done': { borderColor: 'transparent', background: tv('color.background.brand.bold'), color: tv('color.text.inverse') } },
      '.MuiStepButton-root': { margin: 0, width: 'auto', boxSizing: 'border-box', padding: `${tv('space.050')}`, borderRadius: tv('radius.small'), '&.Mui-focusVisible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      '.lds-visually-hidden': { position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 },
      // Menus (DropdownMenu, SplitButton)
      '.lds-menu-paper': { minWidth: `${tv('size.menu.min')}` },
      '.lds-menu-list': { padding: `${tv('space.075')}`, outline: 'none' },
      '.lds-menu-header': { display: 'flex', alignItems: 'center', gap: `${tv('space.150')}`, padding: `${tv('space.150')} ${tv('space.200')}`, borderBottom: `1px solid ${tv('color.border')}` },
      '.lds-menu-header__title': { font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.text') },
      '.lds-menu-header__sub': { font: tv('font.body'), color: tv('color.text.subtlest') },
      // ================= Organisms: data and overlays =================
      // Data table card (DataGridPremium inside): white, slate border, 0.75rem radius; toolbar row on top
      '.lds-table': { display: 'flex', flexDirection: 'column', minWidth: 0, background: tv('elevation.surface'), border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.xs'), overflow: 'hidden',
        '& > .lds-tbar, & > .lds-filterbar': { flex: 'none' }, '& > .lds-filterbar': { padding: tv('space.150'), borderBottom: `1px solid ${tv('color.border.bold')}` } },
      '.lds-table__detail': { padding: `${tv('space.250')} ${tv('space.300')} ${tv('space.300')}`, background: tv('color.background.neutral.subtle'), font: tv('font.body'), color: tv('color.text.subtle') },
      // Modal and side panel parts (MUI Dialog / Drawer do the overlay, focus trap and scroll lock)
      '.lds-modal__head': { display: 'flex', alignItems: 'center', gap: tv('space.200'), minHeight: `${tv('space.800')}`, padding: `${tv('space.200')} ${tv('space.200')} ${tv('space.200')} ${tv('space.300')}`, borderBottom: `1px solid ${tv('color.border')}` },
      '.lds-modal__titles': { flex: 1, minWidth: 0 },
      '.lds-modal__title': { margin: 0, font: tv('font.heading.modal'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
      '.lds-modal__desc': { margin: `${tv('space.050')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest') },
      '.lds-modal__close': { alignSelf: 'flex-start' },
      '.lds-modal__body': { containerType: 'inline-size', padding: tv('space.300'), overflow: 'auto', flex: 1, minHeight: 0, font: tv('font.body'), color: tv('color.text.subtle') },
      '.lds-modal__foot': { display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: tv('space.150'), padding: `${tv('space.200')} ${tv('space.300')}`, borderTop: `1px solid ${tv('color.border')}`, '&.is-split': { justifyContent: 'space-between' } },
      // Overlay (scrim). Contained: covers its positioned parent (docs stages, a busy card).
      '.lds-overlay': { zIndex: tv('layer.blanket') },
      '.lds-overlay.is-contained': { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: tv('color.blanket'), borderRadius: 'inherit', zIndex: 0 },
      // Docs: modal and panel demos sit on a stage that their scrim covers.
      '.lds-inline-stage': { position: 'relative', display: 'flex', justifyContent: 'center', padding: tv('space.200'), borderRadius: tv('radius.large'), background: tv('color.background.neutral.subtle'), '& > .MuiDialog-root, & > .MuiDrawer-root': { position: 'relative', zIndex: 1 }, '& > .MuiDialog-root': { flex: 1, minWidth: 0 } },
      '.lds-inline-stage.is-fill': { position: 'absolute', inset: 0, padding: 0, overflow: 'hidden', background: 'transparent', pointerEvents: 'none', '& .lds-overlay, & .MuiDrawer-paper': { pointerEvents: 'auto' }, '& > .MuiDrawer-root': { position: 'static' } },
      '.lds-panel__head': { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: tv('space.200'), padding: `${tv('space.275')} ${tv('space.400')} ${tv('space.225')}`, borderBottom: `1px solid ${tv('color.border.bold')}` },
      '.lds-panel__leading': { flex: 'none', display: 'flex', alignItems: 'center' },
      '.lds-panel__head:has(.lds-panel__leading)': { alignItems: 'center' },
      '.lds-panel__titles': { minWidth: 0, flex: 1 },
      '.lds-panel__eyebrow': { marginBottom: `${tv('space.050')}`, font: tv('font.body.small'), fontWeight: tv('font.weight.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest') },
      '.lds-stable__empty': { color: tv('color.text.subtlest') },
      '.lds-panel__body.is-flush': { padding: 0, display: 'flex', minHeight: 0 },
      // Filters panel (payroll run, time off, timesheets): category rail beside the chosen category's options.
      '.lds-fpanel': { flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: `${tv('component.filters-panel.rail')} minmax(0, 1fr)` },
      '.lds-fpanel__rail': { display: 'flex', flexDirection: 'column', gap: tv('space.200'), padding: tv('space.200'), borderRight: `1px solid ${tv('color.border')}`, overflowY: 'auto', minHeight: 0 },
      '.lds-fpanel__group': { display: 'flex', flexDirection: 'column', gap: tv('space.025') },
      '.lds-fpanel__group-title': { padding: `0 ${tv('space.100')} ${tv('space.050')}`, font: tv('font.body.small'), letterSpacing: tv('font.letter-spacing.caps'), textTransform: 'uppercase', color: tv('color.text.subtlest') },
      '.lds-fpanel__cat': { display: 'flex', alignItems: 'center', gap: tv('space.100'), width: '100%', padding: `${tv('space.100')} ${tv('space.100')}`, border: 0, borderRadius: tv('radius.medium'), background: 'none', textAlign: 'left', cursor: 'pointer',
        font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), transition: `background ${tv('motion.duration.fast')}`,
        '&:hover': { background: tv('color.background.neutral.subtle') }, '&.is-current': { background: tv('color.background.brand.subtlest'), color: tv('color.text.selected') },
        '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` } },
      '.lds-fpanel__dot': { flex: 'none', width: tv('space.075'), height: tv('space.075'), borderRadius: tv('radius.full'), background: 'transparent', '&[data-on]': { background: tv('color.icon.brand') } },
      '.lds-fpanel__options': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), padding: `${tv('space.200')} ${tv('space.300')}`, overflowY: 'auto', minHeight: 0 },
      '.lds-fpanel__head': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: tv('size.control.xsmall') },
      '.lds-fpanel__count': { font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
      '.lds-fpanel__list': { display: 'flex', flexDirection: 'column' },
      '.lds-fpanel__opt': { padding: `${tv('space.125')} 0`, '&.is-all': { borderBottom: `1px solid ${tv('color.border')}`, marginBottom: tv('space.050') } },
      '.lds-fpanel__empty': { display: 'flex', alignItems: 'center', gap: tv('space.100'), margin: 0, padding: `${tv('space.200')} 0`, color: tv('color.text.subtlest') },
      '.lds-fpanel__match': { font: tv('font.body'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
      '.lds-psection': { minWidth: 0, display: 'flex', flexDirection: 'column', gap: tv('space.200'), font: tv('font.body'), color: tv('color.text.subtle'),
        '&[data-lds-appearance="card"]': { background: tv('elevation.surface'), border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.xlarge'), padding: `${tv('space.250')} ${tv('space.250')} ${tv('space.300')}` },
        '&[data-lds-appearance="plain"]': { gap: tv('space.100') },
        '.lds-panel__body:not(.is-sunken) > & + &': { marginTop: tv('space.250') } },
      '.lds-psection__head': { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: tv('space.200'),
        '[data-lds-appearance="card"] > &': { paddingBottom: tv('space.150'), borderBottom: `1px solid ${tv('color.border')}` } },
      '.lds-psection__titles': { minWidth: 0 },
      '.lds-psection__title': { margin: 0, font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
      '.lds-psection__desc': { margin: `${tv('space.050')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest') },
      '.lds-psection__actions': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flex: 'none' },
      '.lds-panel__title': { margin: 0, font: tv('font.heading.large'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
      '.lds-panel__subtitle': { marginTop: `${tv('space.075')}`, font: tv('font.body'), color: tv('color.text.subtlest') },
      '.lds-panel__head-actions': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flex: 'none' },
      '.lds-panel__tabs': { padding: `0 ${tv('space.400')}`, borderBottom: `1px solid ${tv('color.border')}`, '& .MuiTabs-root': { borderBottom: 0 } },
      '.lds-panel__body': { containerType: 'inline-size', flex: 1, overflow: 'auto', padding: `${tv('space.350')} ${tv('space.400')} ${tv('space.450')}`, minHeight: 0, font: tv('font.body'), color: tv('color.text.subtle'),
        '&.is-sunken': { background: tv('color.background.neutral'), display: 'flex', flexDirection: 'column', gap: tv('space.200'), padding: `${tv('space.150')} ${tv('space.400')} ${tv('space.400')}` } },
      '.lds-panel__foot': { display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: tv('space.150'), padding: `${tv('space.175')} ${tv('space.400')}`, borderTop: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface') },
      // Card
      '.lds-card': { minWidth: 0, background: tv('elevation.surface'), border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.raised'), overflow: 'hidden', font: tv('font.body'), color: tv('color.text.subtle'), textAlign: 'left',
        '&.is-interactive': { display: 'block', width: '100%', padding: 0, cursor: 'pointer', transition: `border-color ${tv('motion.duration.fast')}`, '&:hover, &[data-lds-state="hover"]': { borderColor: tv('color.border.selected') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } } },
      '.lds-card__head': { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: tv('space.200'), padding: `${tv('space.250')} ${tv('space.300')} 0`,
        '&.is-tinted': { padding: `${tv('space.1875')} ${tv('space.250')}`, background: tv('color.background.neutral.subtle'), borderBottom: `1px solid ${tv('color.border')}` } },
      '.lds-card__titles': { minWidth: 0 },
      '.lds-card__title': { margin: 0, font: tv('font.heading.small'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
      '.lds-card__subtitle': { margin: `${tv('space.050')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest') },
      '.lds-card__actions': { display: 'flex', gap: tv('space.100'), flex: 'none' },
      '.lds-card__body': { '&[data-lds-padding="lg"]': { padding: `${tv('space.250')} ${tv('space.300')} ${tv('space.300')}` }, '&[data-lds-padding="md"]': { padding: tv('space.200') }, '&[data-lds-padding="none"]': { padding: 0 } },
      '.lds-card__head:not(.is-tinted) + .lds-card__body[data-lds-padding="none"]': { marginTop: tv('space.200') },
      '.lds-card__foot': { display: 'flex', justifyContent: 'flex-end', gap: tv('space.150'), padding: `${tv('space.150')} ${tv('space.300')}`, borderTop: `1px solid ${tv('color.border')}` },
      // Form section (settings pages: title column + fields column, up to 51.75rem)
      '.lds-form-section': { display: 'grid', gridTemplateColumns: `minmax(${tv('component.form-section.label')}, ${tv('size.settings.label')}) minmax(0, 1fr)`, gap: `${tv('space.300')} ${tv('space.500')}`, padding: `${tv('space.400')} 0`, maxWidth: `${tv('size.settings.fields')}`,
        '& + &': { borderTop: `1px solid ${tv('color.border')}` }, '&[data-lds-layout="stacked"]': { gridTemplateColumns: 'minmax(0, 1fr)', gap: tv('space.200') } },
      '.lds-form-section__title': { margin: 0, font: tv('font.heading.small'), color: tv('color.text') },
      '.lds-form-section__desc': { margin: `${tv('space.050')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest') },
      '.lds-form-section__fields': { display: 'grid', gap: tv('space.250'), minWidth: 0, '&[data-lds-columns="2"]': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } },
      '.lds-form-section__actions': { gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: tv('space.150') },
      [`@container (width < ${hex('component.form-section.split')})`]: { '.lds-form-section': { gridTemplateColumns: 'minmax(0, 1fr)' }, '.lds-form-section__fields[data-lds-columns="2"]': { gridTemplateColumns: 'minmax(0, 1fr)' } },
      // Checkbox tile (selectable card: product option tiles)
      '.lds-tile': { display: 'flex', alignItems: 'flex-start', gap: tv('space.150'), width: '100%', boxSizing: 'border-box', padding: tv('space.200'), border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.large'), background: tv('elevation.surface'),
        font: tv('font.body'), color: tv('color.text.subtle'), textAlign: 'left', cursor: 'pointer', transition: `border-color ${tv('motion.duration.fast')}, background ${tv('motion.duration.fast')}`,
        '&:hover, &[data-lds-state="hover"]': { borderColor: tv('color.border.input.hovered') },
        '&.is-checked': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest'), boxShadow: `inset 0 0 0 1px ${tv('color.border.selected')}` },
        '&:has(input:focus-visible), &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
        '&.is-disabled': { cursor: 'not-allowed', background: tv('color.background.neutral.subtle'), color: tv('color.text.disabled') } },
      '.lds-tile__body': { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}` },
      '.lds-tile__title': { font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.text') },
      // The tile's outline is the focus indicator; the inner control would draw a second ring.
      '.lds-tile .MuiButtonBase-root:has(input:focus-visible) .lds-cbx, .lds-tile .MuiButtonBase-root:has(input:focus-visible) .lds-rdo': { outline: 'none', boxShadow: 'none' },
      '.lds-tile__desc': { color: tv('color.text.subtlest') },
      /* ---- Phase C: gap components ---- */
      // Number field (Base UI): the same field box as TextField, focus from inside, quiet − + steppers at the end.
      '.lds-numfield': { ...FIELD, paddingRight: `${tv('space.050')}`, '&:focus-within': { outline: 'none', borderColor: tv('color.border.focused'), boxShadow: `${tv('elevation.shadow.xs')}, ${tv('focus.ring')}` },
        '&.is-error:focus-within': { borderColor: tv('color.border.danger.bold'), boxShadow: `${tv('elevation.shadow.xs')}, ${tv('focus.ring.danger')}` } },
      '.lds-numfield__input': { flex: 1, minWidth: 0, height: '100%', padding: 0, border: 0, outline: 'none', background: 'transparent', font: 'inherit', color: 'inherit', textAlign: 'right', fontVariantNumeric: 'tabular-nums',
        '&::placeholder': { color: tv('color.text.placeholder') }, '&:disabled': { cursor: 'not-allowed', color: tv('color.text.disabled') } },
      '.lds-numfield__steps': { display: 'inline-flex', gap: `${tv('space.025')}`, flex: 'none' },
      '.lds-numfield__step': { display: 'grid', placeItems: 'center', width: `${tv('size.control.xxsmall')}`, height: `${tv('size.control.xxsmall')}`, padding: 0, border: 0, borderRadius: tv('radius.small-medium'), background: 'none', color: tv('color.icon.subtle'), cursor: 'pointer',
        '&:hover:not(:disabled)': { background: tv('color.background.neutral.subtle'), color: tv('color.text') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
        '&:disabled, &[data-disabled]': { color: tv('color.icon.disabled'), cursor: 'not-allowed' } },
      // Chip toggle group (HOL .hc-chipbtn): 2.5rem chips; on = brand border and tint, #0040c1 text (AA).
      '.lds-chiptoggle.MuiToggleButtonGroup-root': { display: 'flex', flexWrap: 'wrap', gap: tv('space.100'), height: 'auto', padding: 0, background: 'none', border: 0, boxShadow: 'none', borderRadius: 0 },
      '.lds-chiptoggle .lds-chiptoggle__chip.MuiToggleButton-root': { height: tv('size.control'), minWidth: tv('component.chip-toggle.min'), padding: `0 ${tv('space.200')}`, margin: 0, border: `1px solid ${tv('color.border.bold')}`, borderRadius: `${tv('radius.medium')} !important`,
        background: tv('elevation.surface'), boxShadow: tv('elevation.shadow.xs'), font: tv('font.heading.xsmall'), color: tv('color.text.subtle'),
        '&:hover': { background: tv('color.background.neutral.subtle') }, '&.Mui-focusVisible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
        '&.Mui-selected, &.Mui-selected:hover': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest'), color: tv('color.text.information') },
        '&.Mui-disabled': { background: tv('color.background.neutral.subtle'), color: tv('color.text.disabled'), boxShadow: 'none' } },
      // Slider
      '.lds-slider__label': { display: 'flex', justifyContent: 'space-between', gap: tv('space.200'), width: '100%' },
      '.lds-slider__value': { font: tv('font.body.medium'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums' },
      '.lds-slider.MuiSlider-root': { height: `${tv('space.075')}`, padding: `${tv('space.150')} 0`, color: tv('color.background.brand.bold'),
        '& .MuiSlider-rail': { background: tv('color.background.neutral.hovered'), opacity: 1 }, '& .MuiSlider-track': { border: 0 },
        '& .MuiSlider-thumb': { width: `${tv('space.250')}`, height: `${tv('space.250')}`, background: tv('elevation.surface'), border: `${tv('border.width.selected')} solid ${tv('color.background.brand.bold')}`, boxShadow: tv('elevation.shadow.sm'),
          '&:hover, &.Mui-focusVisible': { boxShadow: `${tv('elevation.shadow.sm')}, ${tv('focus.ring')}` }, '&::before': { display: 'none' } },
        '& .MuiSlider-valueLabel': { background: tv('color.background.inverse.bold'), borderRadius: tv('radius.small-medium'), font: tv('font.body.small'), padding: `${tv('space.050')} ${tv('space.100')}` },
        '& .MuiSlider-mark': { width: `${tv('space.050')}`, height: `${tv('space.050')}`, borderRadius: '50%', background: tv('color.border.bold') }, '& .MuiSlider-markActive': { background: tv('elevation.surface') },
        '& .MuiSlider-markLabel': { font: tv('font.body.small'), color: tv('color.text.subtlest') },
        '&.Mui-disabled': { color: tv('color.border.bold'), '& .MuiSlider-thumb': { borderColor: tv('color.border.bold') } } },
      // List
      '.lds-list': { padding: 0, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        '&[data-lds-appearance="boxed"]': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), overflow: 'hidden', background: tv('elevation.surface') } },
      '.lds-list[data-lds-appearance="boxed"] > .lds-list__row + .lds-list__row': { borderTop: `1px solid ${tv('color.border')}` },
      '.lds-list .lds-list__btn': { display: 'flex', alignItems: 'center', gap: tv('space.150'), width: '100%', minHeight: `${tv('size.row')}`, padding: `${tv('space.100')} ${tv('space.200')}`, boxSizing: 'border-box',
        '.lds-list[data-lds-size="sm"] &': { minHeight: `${tv('size.control')}`, padding: `${tv('space.075')} ${tv('space.150')}` },
        '&.MuiListItemButton-root:hover': { background: tv('color.background.neutral.subtle') }, '&.MuiListItemButton-root.Mui-focusVisible': { background: tv('color.background.neutral.subtle'), outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
        '&.is-selected, &.is-selected:hover': { background: tv('color.background.brand.subtlest') },
        '& .lds-cbx': { flex: 'none', display: 'grid', placeItems: 'center', width: `${tv('space.200')}`, height: `${tv('space.200')}`, borderRadius: tv('radius.small'), border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), color: tv('color.icon.inverse') },
        '&.is-selected .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold') } },
      '.lds-list .lds-list__row:has(.lds-list__actions) .lds-list__btn': { paddingRight: `${tv('space.1000')}` },
      '.lds-list__icon': { display: 'grid', placeItems: 'center', width: `${tv('size.control.xsmall')}`, height: `${tv('size.control.xsmall')}`, flex: 'none', borderRadius: tv('radius.medium'), background: tv('color.background.neutral'), color: tv('color.icon.subtle') },
      '.lds-list__text': { display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}`, minWidth: 0, flex: 1 },
      '.lds-list__primary': { font: tv('font.body.medium'), color: tv('color.text'), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      '.lds-list__secondary': { font: tv('font.body.small'), color: tv('color.text.subtlest'), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      '.lds-list__meta': { flex: 'none', font: tv('font.body.medium'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
      '.lds-list__actions': { display: 'inline-flex', gap: `${tv('space.050')}` },
      '.lds-list.is-empty': { padding: tv('space.300') },
      // Simple table (MUI Table): the DataTable look without the grid.
      '.lds-stable': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), overflow: 'hidden', background: tv('elevation.surface'),
        '& .MuiTableCell-root': { font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'), borderBottom: `1px solid ${tv('color.border')}`, padding: `${tv('space.150')} ${tv('space.200')}`, fontVariantNumeric: 'tabular-nums' },
        '&[data-lds-size="sm"] .MuiTableCell-root': { padding: `${tv('space.100')} ${tv('space.150')}` },
        '& .MuiTableHead-root .MuiTableCell-root': { background: tv('color.background.neutral.subtle'), font: tv('font.heading.xsmall'), color: tv('color.text.subtlest') },
        '& .MuiTableBody-root .MuiTableRow-root:last-of-type .MuiTableCell-root': { borderBottom: 0 },
        '& .MuiTableFooter-root .MuiTableCell-root': { background: tv('color.background.neutral.hovered'), font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.text'), borderBottom: 0, borderTop: `1px solid ${tv('color.border')}` } },
      // Popover
      '.lds-popover.MuiPopover-paper': { ...MENU_PAPER, marginTop: `${tv('space.075')}`, display: 'flex', flexDirection: 'column', maxWidth: `calc(100vw - ${tv('size.control.xsmall')})` },
      '.lds-popover__head': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: tv('space.100'), padding: `${tv('space.150')} ${tv('space.150')} 0 ${tv('space.200')}` },
      '.lds-popover__title': { margin: 0, font: tv('font.heading.xsmall'), color: tv('color.text') },
      '.lds-popover__body': { padding: `${tv('space.150')} ${tv('space.200')} ${tv('space.200')}`, font: tv('font.body'), color: tv('color.text.subtle') },
      '.lds-popover__foot': { display: 'flex', justifyContent: 'flex-end', gap: tv('space.100'), padding: `${tv('space.150')} ${tv('space.200')}`, borderTop: `1px solid ${tv('color.border')}` },
      // Tree view (MUI X Rich Tree View)
      '.lds-tree': { font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        '& .MuiTreeItem-content': { gap: tv('space.100'), padding: `${tv('space.075')} ${tv('space.100')}`, borderRadius: tv('radius.small-medium'), color: tv('color.text.subtle'),
          '&:hover': { background: tv('color.background.neutral.subtle') }, '&.Mui-focused, &[data-focused]': { background: tv('color.background.neutral.subtle'), outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
          '&.Mui-selected, &[data-selected]': { background: tv('color.background.selected.hovered'), color: tv('color.text.selected'), fontWeight: tv('font.weight.medium') } },
        '& .MuiTreeItem-label, & .MuiTreeItem-labelInput': { font: 'inherit' }, '& .MuiTreeItem-iconContainer': { color: tv('color.icon.subtle') },
        '& .MuiTreeItem-checkbox': { padding: 0 } },
      /* ---- Charts (MUI X Charts): Lumber grid lines, tooltip, legend, donut and gauge ---- */
      '.lds-chart': { margin: 0, minWidth: 0, position: 'relative', font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        '& .MuiChartsGrid-line': { stroke: tv('color.border.subtle'), strokeDasharray: 'none' }, '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': { stroke: tv('color.border') },
        '& .MuiChartsLegend-root': { gap: `${tv('space.100')} ${tv('space.250')}` }, '& .MuiChartsLegend-label': { font: tv('font.body.small'), color: tv('color.text.subtle') },
        '& .MuiChartsLegend-mark': { borderRadius: '50%' } },
      '.MuiChartsTooltip-paper': { borderRadius: tv('radius.medium'), boxShadow: tv('elevation.shadow.overlay'), border: `1px solid ${tv('color.border')}`, font: tv('font.body'),
        '& .MuiChartsTooltip-labelCell, & .MuiChartsTooltip-valueCell, & .MuiChartsTooltip-axisValueCell, & .MuiTypography-root': { font: tv('font.body.small'), color: tv('color.text.subtle') },
        '& .MuiChartsTooltip-valueCell': { color: tv('color.text'), fontWeight: tv('font.weight.semibold'), fontVariantNumeric: 'tabular-nums' } },
      '.lds-donut': { display: 'flex', alignItems: 'center', gap: tv('space.400'), flexWrap: 'wrap' },
      '.lds-donut__plot': { position: 'relative', flex: 'none' },
      '.lds-donut__center': { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', textAlign: 'center' },
      '.lds-donut__value': { font: tv('font.metric.large'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums' },
      '.lds-donut__label': { font: tv('font.body.small'), color: tv('color.text.subtlest') },
      '.lds-donut__legend': { display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr) auto auto', alignItems: 'center', columnGap: tv('space.150'), rowGap: tv('space.100'), margin: 0, padding: 0, listStyle: 'none', minWidth: tv('component.donut.legend'), flex: 1,
        '& li': { display: 'contents' } },
      '.lds-donut__dot': { width: `${tv('space.125')}`, height: `${tv('space.125')}`, borderRadius: '50%' },
      '.lds-donut__name': { color: tv('color.text.subtle'), minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      '.lds-donut__num': { font: tv('font.body.medium'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums', textAlign: 'right' },
      '.lds-donut__pct': { font: tv('font.body.small'), color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums', textAlign: 'right', minWidth: `${tv('size.control')}` },
      '.lds-sparkline': { display: 'block', width: '100%', minWidth: `${tv('space.800')}` },
      '.lds-gauge': { display: 'flex', flexDirection: 'column', alignItems: 'center' },
      '.lds-gauge__label': { font: tv('font.body.small'), color: tv('color.text.subtlest'), marginTop: `calc(${tv('space.100')} * -1)` },
      /* ---- Batch 4c: specialised molecules and organisms ---- */
      // Period navigator (bordered pill with prev/next)
      '.lds-period': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.025')}`, height: tv('size.control'), padding: `0 ${tv('space.050')}`, boxSizing: 'border-box', border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'),
        background: tv('elevation.surface'), boxShadow: tv('elevation.shadow.xs'), '&[data-lds-size="sm"]': { height: tv('size.control.compact') } },
      '.lds-period__label': { padding: `0 ${tv('space.075')}`, font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
      // Segmented progress bar (hours breakdown)
      '.lds-segbar': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), minWidth: 0 },
      '.lds-segbar__track': { display: 'flex', gap: `${tv('space.025')}`, height: `${tv('space.100')}`, borderRadius: `${tv('radius.small')}`, overflow: 'hidden', background: tv('color.background.neutral') },
      '.lds-segbar__seg, .lds-segbar__dot': { background: tv('color.chart.1'), '&[data-lds-color="orange"]': { background: tv('color.chart.6') }, '&[data-lds-color="purple"]': { background: tv('color.chart.2') },
        '&[data-lds-color="teal"]': { background: tv('color.chart.5') }, '&[data-lds-color="pink"]': { background: tv('color.chart.4') }, '&[data-lds-color="gray"]': { background: tv('color.icon.subtlest') } },
      '.lds-segbar__seg': { height: '100%', minWidth: `${tv('space.050')}` },
      '.lds-segbar__legend': { display: 'flex', flexWrap: 'wrap', gap: `${tv('space.100')} ${tv('space.250')}`, margin: 0, padding: 0, listStyle: 'none', font: tv('font.body.small'), letterSpacing: tv('font.letter-spacing'),
        '& li': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.075')}` } },
      '.lds-segbar__dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, borderRadius: '50%', flex: 'none' },
      '.lds-segbar__label': { color: tv('color.text.subtle') },
      '.lds-segbar__pct': { color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums' },
      '.lds-segbar__value': { color: tv('color.text'), fontWeight: tv('font.weight.semibold'), fontVariantNumeric: 'tabular-nums' },
      // Timeline
      '.lds-timeline': { margin: 0, padding: 0, listStyle: 'none', font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        '&[data-lds-variant="list"]': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), background: tv('elevation.surface'), overflow: 'hidden' } },
      '.lds-timeline__item': { '--tl-tone': tv('color.icon.subtlest'), '--tl-ring': tv('color.border.bold'),
        '&[data-lds-tone="success"]': { '--tl-tone': tv('color.text.success'), '--tl-ring': tv('color.border.success.bold') },
        '&[data-lds-tone="warning"]': { '--tl-tone': tv('color.text.warning'), '--tl-ring': tv('color.border.warning') },
        '&[data-lds-tone="danger"]': { '--tl-tone': tv('color.text.danger'), '--tl-ring': tv('color.border.danger.bold') },
        '&[data-lds-tone="brand"]': { '--tl-tone': tv('color.icon.brand'), '--tl-ring': tv('color.border.information.bold') },
        '.lds-timeline[data-lds-variant="rail"] &': { display: 'grid', gridTemplateColumns: `${tv('space.150')} minmax(0, 1fr)`, columnGap: tv('space.150') },
        '.lds-timeline[data-lds-variant="list"] &': { display: 'grid', gridTemplateColumns: `${tv('space.100')} minmax(0, 1fr) auto`, alignItems: 'center', columnGap: tv('space.150'), padding: `${tv('space.150')} ${tv('space.175')}` } },
      '.lds-timeline[data-lds-variant="list"] > .lds-timeline__item + .lds-timeline__item': { borderTop: `1px solid ${tv('color.border')}` },
      '.lds-timeline__marker': { position: 'relative', display: 'flex', justifyContent: 'center',
        '.lds-timeline[data-lds-variant="rail"] &::before': { content: '""', position: 'absolute', top: 0, bottom: 0, left: `calc(50% - ${tv('space.0125')})`, width: `${tv('space.025')}`, background: tv('color.border') },
        '.lds-timeline[data-lds-variant="rail"] .lds-timeline__item:first-child > &::before': { top: `${tv('space.075')}` },
        '.lds-timeline[data-lds-variant="rail"] .lds-timeline__item:last-child > &::before': { bottom: 'auto', height: `${tv('space.075')}` } },
      '.lds-timeline__dot': { position: 'relative', width: `${tv('space.125')}`, height: `${tv('space.125')}`, borderRadius: '50%', background: 'var(--tl-tone)', boxShadow: `0 0 0 ${tv('border.width.indicator')} ${tv('elevation.surface')}`,
        '.lds-timeline[data-lds-variant="rail"] &': { marginTop: `${tv('space.050')}` },
        '.lds-timeline[data-lds-variant="list"] &': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, boxShadow: 'none' },
        '.lds-timeline[data-lds-variant="rail"] .is-current &': { width: `${tv('space.150')}`, height: `${tv('space.150')}`, marginTop: `${tv('space.0375')}`, boxShadow: `0 0 0 ${tv('border.width.indicator')} ${tv('elevation.surface')}, 0 0 0 ${tv('space.0625')} var(--tl-ring)` } },
      '.lds-timeline__body': { display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}`, paddingBottom: tv('space.250'), minWidth: 0, '.lds-timeline__item:last-child &': { paddingBottom: 0 } },
      '.lds-timeline__status': { marginBottom: `${tv('space.050')}` },
      '.lds-timeline__title': { font: tv('font.heading.xsmall'), color: tv('color.text'), minWidth: 0, '.lds-timeline[data-lds-variant="list"] &': { font: tv('font.body.medium') } },
      '.lds-timeline__desc': { color: tv('color.text.subtlest') },
      '.lds-timeline__time': { font: tv('font.body.small'), color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' },
      '.lds-timeline__extra': { marginTop: tv('space.100') },
      // Month calendar
      '.lds-cal': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), minWidth: 0, font: tv('font.body'), letterSpacing: tv('font.letter-spacing') },
      '.lds-cal__head': { display: 'flex', alignItems: 'center', gap: tv('space.150') },
      '.lds-cal__title': { margin: 0, minWidth: tv('component.calendar.title'), textAlign: 'center', font: tv('font.heading.small'), color: tv('color.text') },
      '.lds-cal__actions': { marginLeft: 'auto', display: 'flex', gap: tv('space.100') },
      '.lds-cal__grid': { width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: 0, border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), overflow: 'hidden', background: tv('elevation.surface'),
        '& th': { padding: `${tv('space.100')}`, background: tv('color.background.neutral.subtle'), borderBottom: `1px solid ${tv('color.border')}`, font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), color: tv('color.text.subtlest'), textAlign: 'center',
          '& abbr': { textDecoration: 'none' } },
        '& th + th, & td + td': { borderLeft: `1px solid ${tv('color.border')}` }, '& tr + tr td': { borderTop: `1px solid ${tv('color.border')}` } },
      '.lds-cal__cell': { height: tv('component.calendar.cell'), padding: `${tv('space.075')}`, verticalAlign: 'top', '&.is-outside': { background: tv('color.background.neutral.subtlest') } },
      '.lds-cal__day': { display: 'inline-grid', placeItems: 'center', minWidth: `${tv('space.275')}`, height: `${tv('space.275')}`, borderRadius: '50%', font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), color: tv('color.text.subtle'),
        '.is-outside &': { color: tv('color.text.placeholder') }, '.is-today &': { background: tv('color.background.brand.bold'), color: tv('color.text.inverse') } },
      '.lds-cal__events': { display: 'flex', flexDirection: 'column', gap: `${tv('space.050')}`, margin: `${tv('space.050')} 0 0`, padding: 0, listStyle: 'none', minWidth: 0 },
      '.lds-cal__event': { display: 'block', width: '100%', boxSizing: 'border-box', padding: `${tv('space.0375')} ${tv('space.075')}`, border: 0, borderLeft: `${tv('border.width.indicator')} solid currentColor`, borderRadius: tv('component.calendar.event.radius'), textAlign: 'left',
        font: `600 ${tv('component.calendar.event.size')}/1.3 ${tv('font.family.sans')}`, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: tv('color.text.information'), background: tv('color.background.information'),
        '&[data-lds-tone="neutral"]': { color: tv('color.text.subtle'), background: tv('color.background.neutral') }, '&[data-lds-tone="success"]': { color: tv('color.text.success'), background: tv('color.background.success') },
        '&[data-lds-tone="warning"]': { color: tv('color.text.warning'), background: tv('color.background.warning') }, '&[data-lds-tone="danger"]': { color: tv('color.text.danger'), background: tv('color.background.danger') },
        '&[data-lds-tone="discovery"]': { color: tv('color.text.discovery'), background: tv('color.background.discovery') },
        'button&': { cursor: 'pointer', '&:hover': { filter: 'brightness(0.97)' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.0125')}` } } },
      '.lds-cal__more': { font: tv('font.body.small'), color: tv('color.text.subtlest'), paddingLeft: `${tv('space.075')}` },
      // Wizard
      '.lds-wizard': { display: 'flex', flexDirection: 'column', minWidth: 0, background: tv('elevation.surface') },
      '.lds-wizard__steps': { paddingBottom: tv('space.250'), borderBottom: `1px solid ${tv('color.border')}`, '.lds-wizard[data-lds-layout="panel"] &': { padding: `${tv('space.200')} ${tv('space.300')}` } },
      '.lds-wizard__body': { flex: 1, minWidth: 0, padding: `${tv('space.300')} 0`, '.lds-wizard[data-lds-layout="panel"] &': { padding: tv('space.300'), overflow: 'auto' } },
      '.lds-wizard__foot': { display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: tv('space.200'), paddingTop: tv('space.200'), borderTop: `1px solid ${tv('color.border')}`,
        '.lds-wizard[data-lds-layout="panel"] &': { padding: `${tv('space.200')} ${tv('space.300')}` } },
      '.lds-wizard__next': { display: 'flex', justifyContent: 'flex-end' },
      '.lds-stepdots': { display: 'inline-flex', gap: `${tv('space.075')}`, '& span': { width: `${tv('space.075')}`, height: `${tv('space.075')}`, borderRadius: '50%', background: tv('color.border.bold') },
        '& span.is-done': { background: tv('color.border.information.bold') }, '& span.is-current': { background: tv('color.background.brand.bold') } },
      // Notification center
      '.lds-ncenter-paper': { width: tv('component.notification-center.width'), maxWidth: `calc(100vw - ${tv('size.control.xsmall')})`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.lg'), border: `1px solid ${tv('color.border')}`, background: tv('elevation.surface'), overflow: 'hidden' },
      '.lds-ncenter': { display: 'flex', flexDirection: 'column', maxHeight: tv('component.notification-center.max-height'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle') },
      '.lds-ncenter__head': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `${tv('space.150')} ${tv('space.150')} ${tv('space.150')} ${tv('space.200')}`, borderBottom: `1px solid ${tv('color.border')}` },
      '.lds-ncenter__title': { margin: 0, font: tv('font.heading.small'), color: tv('color.text') },
      '.lds-ncenter__scroll': { overflowY: 'auto', minHeight: 0 },
      '.lds-ncenter__section + .lds-ncenter__section': { borderTop: `${tv('space.050')} solid ${tv('color.background.neutral')}` },
      '.lds-ncenter__shead': { margin: 0, '& button': { display: 'flex', alignItems: 'center', gap: tv('space.100'), width: '100%', padding: `${tv('space.125')} ${tv('space.200')}`, border: 0, background: 'none', cursor: 'pointer',
        font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), letterSpacing: `${tv('font.letter-spacing.caps-wide')}`, textTransform: 'uppercase', color: tv('color.text.subtlest'),
        '&:hover': { background: tv('color.background.neutral.subtle') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` } } },
      '.lds-ncenter__note': { display: 'flex', gap: tv('space.100'), alignItems: 'flex-start', margin: `0 ${tv('space.200')} ${tv('space.100')}`, padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.medium'),
        background: tv('color.background.neutral.subtle'), border: `1px solid ${tv('color.border')}`, font: tv('font.body.small'), color: tv('color.text.subtlest'), '& svg': { flex: 'none', marginTop: `${tv('space.0125')}` } },
      '.lds-ncenter__list': { margin: 0, padding: 0, listStyle: 'none' },
      '.lds-ncenter__foot': { display: 'flex', justifyContent: 'center', padding: `${tv('space.150')} ${tv('space.200')}`, borderTop: `1px solid ${tv('color.border')}`, background: tv('color.background.neutral.subtle') },
      '.lds-notice': { display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: tv('space.150'), padding: `${tv('space.150')} ${tv('space.200')}`, borderTop: `1px solid ${tv('color.border.subtle')}`,
        '&.is-unread': { background: tv('color.background.brand.subtlest') } },
      '.lds-notice__body': { display: 'flex', flexDirection: 'column', gap: `${tv('space.050')}`, minWidth: 0 },
      '.lds-notice__top': { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: tv('space.150') },
      '.lds-notice__title': { font: tv('font.heading.xsmall'), color: tv('color.text') },
      '.lds-notice__time': { font: tv('font.body.small'), color: tv('color.text.subtlest'), whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
      '.lds-notice__desc': { color: tv('color.text.subtlest') },
      '.lds-notice__action': { display: 'flex', gap: tv('space.100'), marginTop: `${tv('space.050')}` },
      '.lds-task__note': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, font: tv('font.body.small'), color: tv('color.text.subtlest') },
      // Employee picker
      '.lds-picker': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), minWidth: 0 },
      '.lds-picker__controls': { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: tv('space.150'), '& > :last-child': { width: `${tv('size.popover')}` } },
      '.lds-picker__filters': { display: 'flex', flexWrap: 'wrap', gap: tv('space.100') },
      // Check preview (DLT 159 stock; geometry is page pixels at 96 per inch, converted to rem)
      '.lds-check': { position: 'relative', overflow: 'hidden', border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.small'), background: tv('elevation.surface') },
      '.lds-check__page': { position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', color: tv('color.check.ink'), fontFamily: 'Arial, Helvetica, sans-serif', '& > div': { position: 'absolute' } },
      '.lds-check__stock': { inset: 0, background: `repeating-linear-gradient(135deg, ${tv('color.background.information')} 0 ${tv('space.075')}, ${tv('color.background.neutral.subtle')} ${tv('space.075')} ${tv('space.150')})` },
      '.lds-check__lbl': { display: 'block', fontSize: `${tv('font.size.3xs')}`, letterSpacing: 0, color: tv('color.text.placeholder'), marginBottom: `${tv('space.025')}` },
      '.lds-check__company': { left: `${tv('space.400')}`, top: `${tv('space.300')}`, fontSize: `${tv('font.size.xs')}`, lineHeight: tv('font.line-height.compact'), '& strong': { fontSize: `${tv('font.size.md')}` } },
      '.lds-check__bank': { left: tv('component.check.bank.left'), top: tv('component.check.bank.top'), fontSize: `${tv('font.size.xs')}`, fontWeight: tv('font.weight.semibold') },
      '.lds-check__number': { right: `${tv('space.400')}`, top: `${tv('space.300')}`, fontSize: `${tv('font.size.md')}`, fontWeight: tv('font.weight.semibold'), letterSpacing: tv('font.letter-spacing.caps') },
      '.lds-check__date': { right: tv('component.check.date.right'), top: tv('component.check.amount.top'), fontSize: `${tv('font.size.sm')}` },
      '.lds-check__amount': { right: `${tv('space.400')}`, top: tv('component.check.amount.top'), fontSize: tv('component.check.amount.size'), fontWeight: tv('font.weight.semibold'), fontVariantNumeric: 'tabular-nums', width: '24ch', textAlign: 'center' },
      '.lds-check__words': { left: `${tv('space.400')}`, top: tv('component.check.words.top'), right: `${tv('space.400')}`, fontSize: `${tv('font.size.sm')}`, borderBottom: '1px solid currentColor', paddingBottom: `${tv('space.0375')}`, whiteSpace: 'nowrap', overflow: 'hidden' },
      '.lds-check__stars': { letterSpacing: tv('space.025') },
      '.lds-check__payee': { left: `${tv('space.400')}`, top: tv('component.check.payee.top'), fontSize: `${tv('font.size.sm')}`, lineHeight: tv('font.line-height.compact'), display: 'flex', gap: `${tv('space.150')}`, '& .lds-check__lbl': { width: tv('component.check.payee.label'), whiteSpace: 'normal', lineHeight: tv('font.line-height.tight') } },
      '.lds-check__memo': { left: `${tv('space.400')}`, top: tv('component.check.memo.top'), fontSize: `${tv('font.size.xs')}` },
      '.lds-check__sig': { right: `${tv('space.500')}`, top: tv('component.check.sig.top'), width: tv('component.check.width'), textAlign: 'center' },
      '.lds-check__sig-ink': { fontFamily: "'Segoe Script', 'Brush Script MT', cursive", fontSize: `${tv('font.size.3xl')}`, display: 'block', height: `${tv('size.control.xxsmall')}` },
      '.lds-check__sig-rule': { borderTop: '1px solid currentColor' },
      '.lds-check__sig-cap': { fontSize: `${tv('font.size.4xs')}`, marginTop: `${tv('space.025')}`, color: tv('color.text.placeholder') },
      '.lds-check__clear': { left: 0, right: 0, background: tv('color.background.information'), borderTop: `1px dashed ${tv('color.border.information.bold')}`, opacity: 0.8 },
      '.lds-check__micr': { inset: 0, pointerEvents: 'none' },
      '.lds-check__mc': { position: 'absolute', width: `${tv('space.150')}`, textAlign: 'center', fontFamily: tv('font.family.mono'), fontSize: `${tv('font.size.xl')}`, lineHeight: tv('font.line-height.none'), color: tv('color.check.ink') },
      '.lds-check__err': { left: `${tv('space.400')}`, bottom: `${tv('space.1000')}`, fontSize: `${tv('font.size.xs')}`, fontWeight: tv('font.weight.semibold'), background: tv('color.background.danger'), color: tv('color.text.danger'), padding: `${tv('space.050')} ${tv('space.100')}`, borderRadius: `${tv('radius.small')}` },
      '.lds-zoom': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.025')}`, padding: `0 ${tv('space.025')}`, border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'), background: tv('elevation.surface'),
        font: tv('font.body.medium'), color: tv('color.text.subtle'), '& > span': { minWidth: `${tv('size.control.xlarge')}`, textAlign: 'center', fontVariantNumeric: 'tabular-nums' } },
      '.lds-tile .MuiCheckbox-root, .lds-tile .MuiRadio-root': { padding: 0, marginTop: `${tv('space.025')}` },
      // ================= Organisms: shell and navigation (values: RECONCILIATION / product specs) =================
      // Top navigation: grey #5e5e5e bar, 4.5rem, white type; folds into a menu below the chosen breakpoint (container query)
      '.lds-topnav': { containerType: 'inline-size', containerName: 'lds-topnav', position: 'sticky', top: 0, zIndex: tv('layer.topbar'), display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: tv('space.200'),
        height: tv('size.topbar'), padding: `0 ${tv('space.400')}`, boxSizing: 'border-box', background: tv('color.background.topbar'), color: tv('color.text.inverse'), boxShadow: tv('elevation.shadow.md') },
      '.lds-topnav__left, .lds-topnav__right': { display: 'flex', alignItems: 'center', gap: tv('space.050'), minWidth: 0 },
      '.lds-topnav__logo': { display: 'flex', alignItems: 'center', marginRight: `${tv('space.600')}`, flex: 'none', '& img': { display: 'block', height: `${tv('size.control.xsmall')}`, width: 'auto' } },
      '.lds-topnav__nav': { display: 'flex', gap: tv('space.050') },
      '.lds-topnav__item, .lds-topnav__icon': { position: 'relative', display: 'flex', alignItems: 'center', gap: tv('space.100'), padding: `${tv('space.100')} ${tv('space.150')}`, border: 0, borderRadius: tv('radius.small-medium'), background: 'none',
        color: 'inherit', font: tv('font.heading.small'), letterSpacing: tv('font.letter-spacing'), cursor: 'pointer', whiteSpace: 'nowrap',
        '&:hover, &[aria-expanded="true"], &[data-lds-state="hover"]': { background: tv('color.interaction.inverse.hovered') },
        '&.is-active, &.is-active:hover': { background: tv('color.background.topbar.selected') },
        '&:focus-visible, &[data-lds-state="focus"]': { outline: `${tv('border.width.selected')} solid ${tv('color.text.inverse')}`, outlineOffset: `calc(${tv('space.025')} * -1)` } },
      '.lds-topnav__icon': { padding: `${tv('space.125')}` },
      '.lds-topnav__count': { position: 'absolute', top: `${tv('space.025')}`, right: 0, transform: 'scale(.85)' },
      '.lds-topnav__menu': { display: 'none' },
      '.lds-logo-text': { font: tv('font.heading.small'), letterSpacing: `${tv('font.letter-spacing.caps')}`, color: tv('color.text.inverse') },
      [`@container lds-topnav (width < ${hex('component.topnav.collapse.sm')})`]: { '.lds-topnav--collapse-sm .lds-topnav__nav': { display: 'none' }, '.lds-topnav--collapse-sm .lds-topnav__menu': { display: 'block' } },
      [`@container lds-topnav (width < ${hex('component.topnav.collapse.md')})`]: { '.lds-topnav--collapse-md .lds-topnav__nav': { display: 'none' }, '.lds-topnav--collapse-md .lds-topnav__menu': { display: 'block' }, '.lds-topnav__logo': { marginRight: tv('space.150') } },
      [`@container lds-topnav (width < ${hex('component.topnav.collapse.lg')})`]: { '.lds-topnav--collapse-lg .lds-topnav__nav': { display: 'none' }, '.lds-topnav--collapse-lg .lds-topnav__menu': { display: 'block' } },
      // Side navigation: settings rail (neutral) and reports list (brand)
      '.lds-sidenav': { display: 'flex', flexDirection: 'column', gap: tv('space.200'), width: `var(--sidenav-w, ${tv('size.settings.nav')})`, boxSizing: 'border-box', font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        '&.is-bordered': { padding: `${tv('space.400')} ${tv('space.250')} 0`, borderRight: `1px solid ${tv('color.border.bold')}` } },
      '.lds-sidenav__section': { display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}`, padding: 0 },
      // Group headers are never smaller than the items: settings uses an item-sized parent row (0.875rem/600), reports a 1rem/600 group.
      '.lds-sidenav__title': { display: 'flex', alignItems: 'center', gap: tv('space.100'), width: '100%', boxSizing: 'border-box', padding: `${tv('space.100')} ${tv('space.150')}`, border: 0, background: 'none',
        font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), textAlign: 'left',
        '.lds-sidenav[data-lds-variant="brand"] &': { font: tv('font.heading.small'), padding: `${tv('space.125')} ${tv('space.150')}` },
        '&[aria-expanded]': { cursor: 'pointer', borderRadius: tv('radius.small-medium'), '&:hover': { background: tv('color.background.neutral.subtle') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
        '& .lds-sidenav__chev': { marginLeft: 'auto', display: 'inline-flex', color: tv('color.icon.subtle'), transform: 'rotate(-90deg)', transition: `transform ${tv('motion.duration.fast')}` },
        '&[aria-expanded="true"] .lds-sidenav__chev': { transform: 'none' } },
      // Settings: children of a group sit 0.75rem in from the parent row.
      '.lds-sidenav[data-lds-variant="neutral"] .lds-sidenav__title[aria-expanded] + * .lds-sidenav__item': { paddingLeft: `${tv('space.300')}` },
      // Scoped under .lds-sidenav so it outranks MUI ListItemButton's own padding, centring and selected colour.
      '.lds-sidenav .lds-sidenav__item': { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', minHeight: 0, gap: `${tv('space.025')}`, padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.small-medium'), font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'),
        '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle'), color: tv('color.text') },
        '&.Mui-focusVisible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, background: 'transparent' },
        '&.Mui-selected, &.Mui-selected:hover': { background: tv('color.background.neutral'), color: tv('color.text') } },
      '.lds-sidenav[data-lds-variant="brand"] .lds-sidenav__item.Mui-selected, .lds-sidenav[data-lds-variant="brand"] .lds-sidenav__item.Mui-selected:hover': { background: tv('color.background.selected.hovered'), color: tv('color.text.selected'), fontWeight: tv('font.weight.medium'), boxShadow: `inset ${tv('border.width.indicator')} 0 0 ${tv('color.background.brand.bold')}`, borderRadius: `0 ${tv('radius.small-medium')} ${tv('radius.small-medium')} 0` },
      '.lds-sidenav__desc': { font: tv('font.body.small'), color: tv('color.text.subtle') },
      '.lds-sidenav__empty': { padding: `0 ${tv('space.150')}`, color: tv('color.text.disabled') },
      // Sub-navigation (run / lifecycle bar): grey, sticky under the top bar, three columns
      '.lds-subnav': { containerType: 'inline-size', containerName: 'lds-subnav', overflowX: 'auto', position: 'sticky', top: 'var(--subnav-top, 0)', zIndex: tv('layer.sticky'), boxSizing: 'border-box', background: tv('color.background.neutral'), borderBottom: `1px solid ${tv('color.border.bold')}`, boxShadow: tv('elevation.shadow.sticky') },
      // The side columns never shrink below their content, so nothing overlaps; a container narrower than the content scrolls.
      '.lds-subnav__inner': { display: 'grid', gridTemplateColumns: 'minmax(max-content, 1fr) auto minmax(max-content, 1fr)', minWidth: 'max-content', alignItems: 'center', gap: tv('space.200'), minHeight: `${tv('space.800')}`, padding: `0 ${tv('space.400')}`, '.lds-subnav[data-lds-size="md"] &': { minHeight: `${tv('size.row')}`, padding: `0 ${tv('space.300')}` } },
      '.lds-subnav__start': { display: 'flex', alignItems: 'center', gap: tv('space.100'), minWidth: 'max-content' },
      '.lds-subnav__center': { display: 'flex', justifyContent: 'center', minWidth: 0 },
      '.lds-subnav__end': { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: tv('space.150'), minWidth: 'max-content' },
      '.lds-subnav__back': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, padding: `${tv('space.050')} ${tv('space.075')}`, border: 0, borderRadius: tv('radius.small'), background: 'none', font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), cursor: 'pointer', whiteSpace: 'nowrap',
        '&:hover, &[data-lds-state="hover"]': { color: tv('color.text'), background: tv('color.background.neutral.hovered') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      '.lds-subnav__back-icon': { display: 'none' },
      '.lds-subnav__meta': { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', lineHeight: tv('font.line-height.snug'), whiteSpace: 'nowrap', '& b': { font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.text.subtle') }, '& span': { font: tv('font.body.small'), color: tv('color.text.subtlest') } },
      [`@container lds-subnav (width < ${hex('component.subnav.max')})`]: { '.lds-subnav__back': { display: 'none' }, '.lds-subnav__back-icon': { display: 'inline-flex' } },
      // Page header
      '.lds-page-header': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), '&.is-divider': { paddingBottom: tv('space.300'), borderBottom: `1px solid ${tv('color.border')}` } },
      '.lds-page-header__row': { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: tv('space.200'), flexWrap: 'wrap' },
      '.lds-page-header__titles': { minWidth: 0, display: 'flex', alignItems: 'flex-start', gap: tv('space.150') },
      '.lds-page-header__title-row': { display: 'flex', alignItems: 'center', gap: tv('space.150'), flexWrap: 'wrap' },
      '.lds-page-header__title': { margin: 0, font: tv('font.heading.large'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), '.lds-page-header[data-lds-size="large"] &': { font: tv('font.heading.xlarge') } },
      '.lds-page-header__desc': { margin: `${tv('space.075')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest'), maxWidth: `${tv('size.prose')}` },
      '.lds-page-header__actions': { display: 'flex', gap: tv('space.150'), alignItems: 'center', flexWrap: 'wrap' },
      // Filter bar
      // Filters toggle with applied filters (product RUN .fbtn): blue border; #0040c1 text keeps AA (the prototype's #2970ff is the open brand-blue question).
      '.lds-filterbar .lds-btn.lds-filterbar__toggle.is-applied[data-lds-hierarchy]': { borderColor: tv('color.border.selected'), color: tv('color.text.information'), '& .lds-icon': { color: tv('color.icon.brand') } },
      '.lds-filterbar': { display: 'flex', alignItems: 'center', gap: tv('space.150'), flexWrap: 'wrap', minWidth: 0, '& .lds-field': { width: `var(--filter-search-w, ${tv('size.popover')})`, flex: 'none' } },
      '.lds-filterbar__chips': { flex: 1, minWidth: 0 },
      '.lds-filterbar__end': { display: 'flex', alignItems: 'center', gap: tv('space.100'), marginLeft: 'auto' },
      // Table toolbar and bulk action bar (inside the table card)
      '.lds-tbar': { display: 'flex', alignItems: 'center', gap: tv('space.150'), minHeight: tv('component.toolbar.min'), padding: tv('space.150'), boxSizing: 'border-box', borderBottom: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), '& .lds-field': { width: `var(--tbar-search-w, ${tv('size.popover')})`, flex: 'none' } },
      '.lds-tbar__start, .lds-tbar__end': { display: 'flex', alignItems: 'center', gap: tv('space.100'), minWidth: 0 },
      '.lds-tbar__end': { marginLeft: 'auto' },
      '.lds-tbar__title': { font: tv('font.heading.small'), color: tv('color.text'), whiteSpace: 'nowrap' },
      '.lds-bulkbar': { display: 'flex', alignItems: 'center', gap: tv('space.150'), width: '100%', font: tv('font.body.medium'), color: tv('color.text.selected'),
        '.lds-tbar.is-bulk &': {}, '&.is-floating': { position: 'fixed', left: '50%', bottom: tv('space.400'), transform: 'translateX(-50%)', width: 'auto', zIndex: tv('layer.toast'), padding: `${tv('space.100')} ${tv('space.100')} ${tv('space.100')} ${tv('space.200')}`,
          borderRadius: tv('radius.large'), background: tv('color.background.inverse'), color: tv('color.text.inverse'), boxShadow: tv('elevation.shadow.lg') } },
      '.lds-tbar.is-bulk': { background: tv('color.background.brand.subtlest') },
      '.lds-bulkbar.is-floating .MuiButton-root[data-lds-hierarchy="tertiary-gray"]': { color: tv('color.text.inverse'), '&:hover': { background: tv('color.interaction.inverse.hovered') } },
      '.lds-bulkbar__count': { fontWeight: tv('font.weight.semibold'), whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
      '.lds-bulkbar__actions': { display: 'flex', alignItems: 'center', gap: tv('space.100'), marginLeft: 'auto' },
      // ---------------- Feedback and display molecules (values: RECONCILIATION / v1.2) ----------------
      // Banner: page-level notice in a white card with a tinted icon halo
      '.lds-banner': { display: 'flex', alignItems: 'flex-start', gap: tv('space.150'), padding: tv('space.200'), border: '1px solid', borderRadius: tv('radius.large'), background: tv('elevation.surface'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'), boxShadow: tv('elevation.shadow.xs'),
        '&[data-lds-appearance="information"]': { borderColor: tv('color.border.information'), '--ban-bg': tv('color.background.information'), '--ban-fg': tv('color.icon.information') },
        '&[data-lds-appearance="success"]': { borderColor: tv('color.border.success'), '--ban-bg': tv('color.background.success'), '--ban-fg': tv('color.icon.success') },
        '&[data-lds-appearance="warning"]': { borderColor: tv('color.border.warning'), '--ban-bg': tv('color.background.warning'), '--ban-fg': tv('color.icon.warning') },
        '&[data-lds-appearance="error"]': { borderColor: tv('color.border.danger'), '--ban-bg': tv('color.background.danger'), '--ban-fg': tv('color.icon.danger') },
        '&[data-lds-appearance="neutral"]': { borderColor: tv('color.border'), '--ban-bg': tv('color.background.neutral'), '--ban-fg': tv('color.icon.subtle') } },
      '.lds-banner__icon': { display: 'grid', placeItems: 'center', width: `${tv('size.control')}`, height: `${tv('size.control')}`, flex: 'none', margin: `calc(${tv('space.075')} * -1) 0`, borderRadius: '50%', background: 'var(--ban-bg)', color: 'var(--ban-fg)', boxShadow: `0 0 0 ${tv('space.075')} var(--ban-bg)` },
      '.lds-banner__body': { flex: 1, minWidth: 0, alignSelf: 'center' },
      '.lds-banner__title': { fontWeight: tv('font.weight.semibold'), color: tv('color.text') },
      '.lds-banner__title + .lds-banner__text': { marginTop: `${tv('space.025')}` },
      '.lds-banner__actions': { display: 'flex', alignItems: 'center', gap: tv('space.100'), alignSelf: 'center', flex: 'none' },
      '.lds-carousel': { display: 'flex', flexDirection: 'column', gap: tv('space.100') },
      '.lds-carousel__viewport': { overflow: 'hidden' },
      '.lds-carousel__track': { display: 'flex', gap: tv('space.150'), transition: `transform ${tv('motion.duration.slower')} ${tv('motion.easing.standard')}`, '@media (prefers-reduced-motion: reduce)': { transition: 'none' } },
      '.lds-carousel__slide': { flex: `0 0 ${tv('component.carousel.slide')}`, minWidth: 0, transition: `opacity ${tv('motion.duration.medium')}`, // Dimmed enough to read as "next", not so much that its text drops under 4.5:1.
        '&:not(.is-active)': { opacity: 0.8, cursor: 'pointer' } },
      '.lds-carousel__nav': { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: tv('space.100'), font: tv('font.body.small'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
      // Inline message: icon (+ short text) that opens the detail
      '.lds-inline-msg': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, padding: `${tv('space.025')} ${tv('space.050')}`, border: 0, borderRadius: tv('radius.small'), background: 'none', font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), cursor: 'pointer',
        '&[data-lds-appearance="information"]': { color: tv('color.text.information') }, '&[data-lds-appearance="warning"]': { color: tv('color.text.warning') },
        '&[data-lds-appearance="error"]': { color: tv('color.text.danger') }, '&[data-lds-appearance="success"]': { color: tv('color.text.success') },
        '&:hover span, &[data-lds-state="hover"] span': { textDecoration: 'underline' }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      '.lds-inline-msg__pop': { maxWidth: `${tv('size.popover')}`, padding: `${tv('space.150')} ${tv('space.200')}`, font: tv('font.body'), color: tv('color.text.subtle') },
      // Toasts: tinted surface; title, text, icon and action share the semantic colour
      '.lds-toasts': { position: 'fixed', top: `calc(${tv('size.topbar')} + ${tv('space.200')})`, right: tv('space.400'), zIndex: tv('layer.toast'), display: 'flex', flexDirection: 'column', gap: tv('space.150'), width: `min(${tv('size.toast')}, calc(100vw - 2 * ${tv('space.200')}))`, pointerEvents: 'none' },
      '.lds-toast': { pointerEvents: 'auto', position: 'relative', display: 'flex', gap: tv('space.200'), alignItems: 'flex-start', width: '100%', boxSizing: 'border-box', padding: tv('space.200'), border: '1px solid', borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.lg'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        animation: `lds-toast-in ${tv('motion.duration.medium')} ${tv('motion.easing.standard')}`, '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        '&[data-lds-appearance="success"]': { background: tv('color.background.success.subtlest'), borderColor: tv('color.border.success.bold'), color: tv('color.text.success') },
        '&[data-lds-appearance="error"]': { background: tv('color.background.danger.subtlest'), borderColor: tv('color.border.danger.bold'), color: tv('color.text.danger') },
        '&[data-lds-appearance="warning"]': { background: tv('color.background.warning'), borderColor: tv('color.border.warning'), color: tv('color.text.warning') },
        '&[data-lds-appearance="information"], &[data-lds-appearance="loading"]': { background: tv('color.background.information'), borderColor: tv('color.border.information.bold'), color: tv('color.text.information') } },
      '@keyframes lds-toast-in': { from: { opacity: 0, transform: `translateX(${tv('space.300')})` }, to: { opacity: 1, transform: 'none' } },
      '.lds-toast__body': { flex: 1, minWidth: 0, paddingRight: tv('space.300') },
      '.lds-toast__title': { fontWeight: tv('font.weight.semibold'), lineHeight: tv('font.line-height.compact') },
      '.lds-toast__desc': { fontWeight: tv('font.weight.medium'), marginTop: tv('space.050'), lineHeight: tv('font.line-height.comfortable') },
      '.lds-toast__actions': { display: 'flex', gap: tv('space.150'), marginTop: tv('space.150') },
      '.lds-toast__action': { padding: 0, border: 0, background: 'none', font: 'inherit', fontWeight: tv('font.weight.semibold'), color: 'inherit', cursor: 'pointer', '&:hover': { textDecoration: 'underline' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, borderRadius: tv('radius.small') } },
      '.lds-toast__close': { position: 'absolute', top: `${tv('space.0875')}`, right: `${tv('space.0875')}`, display: 'grid', padding: `${tv('space.100')}`, border: 0, borderRadius: tv('radius.medium'), background: 'none', color: 'inherit', cursor: 'pointer', '&:hover': { background: tv('color.background.neutral.subtle') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      // Empty state
      '.lds-empty': { display: 'flex', flexDirection: 'column', gap: tv('space.050'), padding: `${tv('space.400')} ${tv('space.300')}`, color: tv('color.text.subtlest'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        '&.is-center': { alignItems: 'center', textAlign: 'center' }, '&.is-start': { alignItems: 'flex-start' },
        '&.is-boxed': { padding: `${tv('space.700')} ${tv('space.300')}`, border: `${tv('border.width.medium')} dashed ${tv('color.border.bold')}`, borderRadius: tv('radius.large'), background: tv('elevation.surface') } },
      '.lds-empty__title': { font: tv('font.heading.small'), color: tv('color.text.subtle'), '.is-boxed &': { color: tv('color.text') } },
      '.lds-empty__desc': { maxWidth: `${tv('size.prose.narrow')}` },
      '.lds-empty__action': { display: 'flex', gap: tv('space.150'), marginTop: tv('space.150') },
      '.lds-empty__icon': { marginBottom: tv('space.150') },
      // Metric card
      '.lds-metrics': { display: 'grid', gap: tv('space.200'), gridTemplateColumns: `repeat(auto-fit, minmax(var(--metric-min, ${tv('component.metric.min')}), 1fr))` },
      '.lds-metric': { position: 'relative', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: tv('space.100'), padding: tv('space.300'), boxSizing: 'border-box', width: '100%', textAlign: 'left',
        background: tv('elevation.surface.raised'), border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.xs'), font: tv('font.body'), color: tv('color.text'),
        '&.is-interactive': { cursor: 'pointer', transition: `border-color ${tv('motion.duration.fast')}`, '&:hover, &[data-lds-state="hover"]': { borderColor: tv('color.border.selected') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
        '&[data-lds-appearance="dark"]': { background: `linear-gradient(45deg, ${tv('color.background.neutral.boldest')}, ${tv('color.background.neutral.bold')})`, borderColor: 'transparent', '& .lds-metric__label, & .lds-metric__value, & .lds-metric__info, & .lds-metric__note': { color: tv('color.text.inverse') } } },
      '.lds-metric__label': { display: 'flex', alignItems: 'center', gap: `${tv('space.075')}`, font: tv('font.body.large'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle') },
      '.lds-metric__info': { display: 'inline-flex', color: tv('color.icon.subtle'), borderRadius: '50%', cursor: 'help', '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      '.lds-metric__value': { maxWidth: '100%', overflowWrap: 'anywhere', font: tv('font.metric.large'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums' },
      '.lds-metric__row': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flexWrap: 'wrap' },
      '.lds-metric__note': { font: tv('font.body'), color: tv('color.text.subtlest') },
      '.lds-metric__chips': { display: 'flex', gap: tv('space.100'), overflowX: 'auto', scrollbarWidth: 'none', maxWidth: '100%' },
      '.lds-metric__footer': { alignSelf: 'stretch', display: 'flex', justifyContent: 'flex-end', marginTop: tv('space.100'), paddingTop: tv('space.150'), borderTop: `1px solid ${tv('color.border')}` },
      // Detail list (product key/value rows, definition table and strip)
      '.lds-dl': { margin: 0, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        '&[data-lds-variant="table"]': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), overflow: 'hidden', background: tv('elevation.surface') },
        '&[data-lds-variant="strip"]': { display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', gap: tv('space.250'), padding: `${tv('space.150')} ${tv('space.200')}`, border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'), background: tv('color.background.neutral.subtle') },
        '&[data-lds-variant="stacked"]': { display: 'grid', gridTemplateColumns: 'repeat(var(--dl-cols, 2), minmax(0, 1fr))', gap: `${tv('space.200')} ${tv('space.300')}` } },
      '.lds-dl__row': { minWidth: 0,
        '.lds-dl[data-lds-variant="table"] &': { display: 'grid', gridTemplateColumns: `minmax(0, var(--dl-label, ${tv('component.detail-list.label')})) minmax(min-content, 1fr)`, gap: tv('space.200'), padding: `${tv('space.175')} ${tv('space.250')}` },
        '.lds-dl[data-lds-variant="strip"] &': { display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}` },
        '.lds-dl[data-lds-variant="stacked"] &': { display: 'flex', flexDirection: 'column', gap: `${tv('space.050')}` } },
      '.lds-psection > .lds-dl[data-lds-variant="table"]:not(.is-bordered) > .lds-dl__row': { paddingInline: 0 },
      '.lds-dl.is-bordered': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), '& > .lds-dl__row': { padding: `${tv('space.150')} ${tv('space.200')}` } },
      '.lds-dl[data-lds-align="end"] > .lds-dl__row > .lds-dl__value': { textAlign: 'right', fontWeight: tv('font.weight.semibold'), color: tv('color.text') },
      '.lds-dl[data-lds-variant="table"] > .lds-dl__row + .lds-dl__row': { borderTop: `1px solid ${tv('color.border')}` },
      '.lds-dl[data-lds-variant="strip"] > .lds-dl__row + .lds-dl__row': { paddingLeft: tv('space.250'), borderLeft: `1px solid ${tv('color.border.bold')}` },
      '.lds-dl__label': { margin: 0, color: tv('color.text.subtlest'), fontWeight: tv('font.weight.regular'), '.lds-dl[data-lds-variant="strip"] &': { fontWeight: tv('font.weight.medium') } },
      '.lds-dl__value': { margin: 0, minWidth: 0, fontWeight: tv('font.weight.medium'), color: tv('color.text.subtle'), overflowWrap: 'break-word', '.lds-dl[data-lds-variant="strip"] &': { font: tv('font.metric.medium'), color: tv('color.text') }, '.lds-dl[data-lds-variant="stacked"] &': { color: tv('color.text') } },
      '.lds-dl__value.is-empty': { color: tv('color.text.subtlest'), fontWeight: tv('font.weight.regular') },
      // Avatar item (person cell)
      // Accordion containers
      '.lds-accordion': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), background: tv('elevation.surface'), overflow: 'hidden',
        '&[data-lds-appearance="cards"]': { border: 0, background: 'none', overflow: 'visible', display: 'flex', flexDirection: 'column', gap: tv('space.150'), '& > .MuiAccordion-root': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), background: tv('elevation.surface'), overflow: 'hidden' } } },
      '.lds-accordion .MuiAccordion-root.has-actions': { position: 'relative', '& > .MuiAccordion-heading .MuiAccordionSummary-root': { paddingRight: tv('component.accordion.actions.reserve') } },
      '.lds-accordion__actions': { position: 'absolute', top: 0, right: `${tv('space.200')}`, height: tv('component.accordion.head'), display: 'flex', alignItems: 'center', gap: tv('space.100'), zIndex: 1,
        '.lds-accordion[data-lds-appearance="cards"] &': { height: tv('component.accordion.head.cards'), right: tv('space.250') } },
      '.lds-accordion__meta': { marginLeft: 'auto', fontWeight: tv('font.weight.medium'), color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums', paddingLeft: tv('space.150') },
      '.lds-avatar-item': { display: 'inline-flex', alignItems: 'center', gap: tv('space.150'), minWidth: 0, maxWidth: '100%', font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), '&[data-lds-size="sm"]': { gap: tv('space.100') } },
      '.lds-avatar-item__text': { display: 'flex', flexDirection: 'column', minWidth: 0 },
      '.lds-avatar-item__primary': { display: 'inline-flex', alignItems: 'center', gap: tv('space.050'), minWidth: 0, fontWeight: tv('font.weight.medium'), color: tv('color.text'), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
      'button.lds-avatar-item__primary': { padding: 0, border: 0, background: 'none', font: 'inherit', fontWeight: tv('font.weight.semibold'), color: tv('color.link'), cursor: 'pointer', textAlign: 'left', '&:hover, &[data-lds-state="hover"]': { textDecoration: 'underline', color: tv('color.link.pressed') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, borderRadius: tv('radius.xsmall') } },
      '.lds-avatar-item__secondary': { font: tv('font.body.small'), color: tv('color.text.subtlest'), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
      // Record pager
      '.lds-pager': { display: 'inline-flex', alignItems: 'center', gap: tv('space.100'), font: tv('font.body.medium'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' },
      // Change summary (old → new)
      '.lds-change': { display: 'flex', flexDirection: 'column', gap: tv('space.100'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
        '&[data-lds-variant="box"]': { padding: `${tv('space.150')} ${tv('space.200')}`, border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), background: tv('color.background.neutral.subtle') },
        '&[data-lds-variant="inline"]': { gap: `${tv('space.025')}` } },
      '.lds-change__line': { display: 'flex', alignItems: 'baseline', gap: tv('space.100'), flexWrap: 'wrap', minWidth: 0 },
      '.lds-change__old': { color: tv('color.text.subtlest'), textDecoration: 'line-through' },
      '.lds-change__old-note': { color: tv('color.text.danger'), fontWeight: tv('font.weight.medium') },
      '.lds-change__arrow': { display: 'inline-flex', color: tv('color.icon.subtlest'), alignSelf: 'center' },
      '.lds-change__new': { color: tv('color.text.selected'), fontWeight: tv('font.weight.semibold') },
      '.lds-change__new-note': { color: tv('color.text.subtlest') },
      // Status menu button (status dot pill with chevron)
      '.lds-status-btn': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.075')}`, height: `${tv('size.control.xxsmall')}`, padding: `0 ${tv('space.100')} 0 ${tv('space.125')}`, border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.full'), background: tv('elevation.surface'),
        boxShadow: tv('elevation.shadow.xs'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'), cursor: 'pointer', whiteSpace: 'nowrap',
        '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
        '&:disabled': { color: tv('color.text.disabled'), cursor: 'not-allowed', boxShadow: 'none' }, '&[aria-expanded="true"] .lds-status-btn__chev': { transform: 'rotate(180deg)' } },
      '.lds-status-btn__dot, .lds-menu__dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, borderRadius: '50%', flex: 'none' },
      '.lds-status-btn__chev': { display: 'inline-flex', color: tv('color.icon.subtle'), transition: `transform ${tv('motion.duration.fast')}` },
      // Field parts
      '.lds-field__foot': { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: `${tv('space.150')}` },
      '.lds-field__hint': { display: 'inline-flex', color: tv('color.icon.subtlest'), cursor: 'help', borderRadius: '50%', '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      '.lds-field__count': { ...FIELD_MSG, flex: 'none', color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
      '.lds-msg--error svg': { color: tv('color.icon.danger') },
      '.lds-msg.lds-msg--warning': { color: tv('color.text.warning'), fontWeight: tv('font.weight.medium'), '& svg': { color: tv('color.icon.warning') } },
      '.lds-msg.lds-msg--info': { '& svg': { color: tv('color.icon.subtle') } },
      '.lds-input__affix': { font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), flex: 'none' },
      '.lds-input__clear': { display: 'grid', placeItems: 'center', width: `${tv('space.300')}`, height: `${tv('space.300')}`, padding: 0, border: 0, borderRadius: '50%', background: 'none', color: tv('color.text.placeholder'), cursor: 'pointer',
        '&:hover': { background: tv('color.background.neutral'), color: tv('color.text') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.0125')}` } },
      // File upload
      '.lds-upload': { display: 'flex', flexDirection: 'column', gap: `${tv('space.150')}` },
      '.lds-upload__zone': { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: `${tv('space.050')}`, width: '100%', padding: `${tv('space.250')} ${tv('space.300')}`, border: `1px dashed ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'),
        background: tv('elevation.surface'), textAlign: 'center', font: tv('font.body'), color: tv('color.text.subtlest'), cursor: 'pointer', transition: `border-color ${tv('motion.duration.fast')}, background ${tv('motion.duration.fast')}`,
        '&:hover, &.is-drag, &[data-lds-state="hover"]': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest') },
        '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
        '&.is-disabled': { cursor: 'not-allowed', background: tv('color.background.neutral.subtle'), borderColor: tv('color.border.bold') },
        '&.is-error': { borderColor: tv('color.border.danger.bold') } },
      '.lds-upload__icon': { display: 'grid', placeItems: 'center', width: `${tv('size.control')}`, height: `${tv('size.control')}`, marginBottom: `${tv('space.100')}`, border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), color: tv('color.icon.subtle'), boxShadow: tv('elevation.shadow.xs'), background: tv('elevation.surface') },
      '.lds-upload__title': { font: tv('font.body.medium'), color: tv('color.text') },
      '.lds-upload__link': { fontWeight: tv('font.weight.semibold'), color: tv('color.link') },
      '.lds-upload__hint': { font: tv('font.body.small'), color: tv('color.text.subtle') },
      '.lds-upload__list': { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: `${tv('space.100')}` },
      '.lds-file': { display: 'flex', alignItems: 'flex-start', gap: `${tv('space.150')}`, padding: `${tv('space.150')} ${tv('space.175')}`, border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), background: tv('elevation.surface') },
      '.lds-file.is-error': { borderColor: tv('color.border.danger.bold'), background: tv('color.background.danger') },
      '.lds-file__type': { flex: 'none', display: 'grid', placeItems: 'center', width: `${tv('size.control.xsmall')}`, height: `${tv('size.control')}`, color: tv('color.icon.brand') },
      '.lds-file.is-error .lds-file__type': { color: tv('color.icon.danger') },
      '.lds-file__body': { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: `${tv('space.050')}` },
      '.lds-file__name': { font: tv('font.body.medium'), color: tv('color.text'), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      '.lds-file__meta': { font: tv('font.body.small'), color: tv('color.text.subtle') },
      '.lds-file.is-error .lds-file__meta': { color: tv('color.text.danger') },
      '.lds-file__progress': { display: 'flex', alignItems: 'center', gap: `${tv('space.150')}`, marginTop: `${tv('space.050')}` },
      '.lds-file__progress .MuiLinearProgress-root': { flex: 1 },
      '.lds-file__pct': { font: tv('font.body.small'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums', minWidth: `${tv('size.control.compact')}`, textAlign: 'right' },
      '.lds-file__done': { display: 'inline-flex', color: tv('color.icon.success') },
    } },
    MuiButtonBase: { defaultProps: { disableRipple: true, disableTouchRipple: true } },

    /* ---------------- Button: Figma hierarchies × destructive × sizes xs–xl ----------------
       Lumber wrappers set data-lds-hierarchy / data-lds-destructive / data-lds-size. Raw MUI buttons map onto the same looks:
       contained = primary, outlined secondary = secondary-gray, outlined primary = secondary-color,
       text secondary = tertiary-gray, text primary = tertiary-color, colour error = destructive. */
    MuiButton: {
      defaultProps: { disableElevation: true, variant: 'contained', color: 'primary' },
      styleOverrides: {
        root: {
          minWidth: 0, gap: tv('space.100'), borderRadius: tv('radius.medium'), border: '1px solid transparent',
          // MUI 7 puts a zero-width "\u200b" ::before in every Button (baseline for its loading API). With our gap it became an
          // invisible first flex item: 0.5rem of extra space on the left of every button. Heights are fixed, so it is removed.
          '&::before': { content: 'none', display: 'none' },
          fontWeight: tv('font.weight.semibold'), textTransform: 'none', letterSpacing: tv('font.letter-spacing'), whiteSpace: 'nowrap', lineHeight: `${tv('font.line-height.sm')}`,
          transition: `background-color ${tv('motion.duration.fast')}, border-color ${tv('motion.duration.fast')}, color ${tv('motion.duration.fast')}`,
          ...buttonSizes,
          [S.focus]: focusOutline,
          '& .MuiButton-startIcon, & .MuiButton-endIcon': { margin: 0 },
          '& .lds-btn-dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, borderRadius: '50%', background: tv('color.background.success.bold'), flex: 'none' },
          /* primary */
          '&[data-lds-hierarchy="primary"], &.MuiButton-contained.MuiButton-colorPrimary': BTN.primary,
          '&[data-lds-hierarchy="primary"][data-lds-destructive="true"], &.MuiButton-contained.MuiButton-colorError': BTN.primaryDanger,
          /* secondary */
          '&[data-lds-hierarchy="secondary-gray"], &.MuiButton-outlined.MuiButton-colorSecondary, &.MuiButton-outlined.MuiButton-colorInherit': BTN.secondaryGray,
          '&[data-lds-hierarchy="secondary-color"], &.MuiButton-outlined.MuiButton-colorPrimary': BTN.secondaryColor,
          '&[data-lds-hierarchy^="secondary"][data-lds-destructive="true"], &.MuiButton-outlined.MuiButton-colorError': BTN.secondaryDanger,
          /* tertiary */
          '&[data-lds-hierarchy="tertiary-gray"], &.MuiButton-text.MuiButton-colorSecondary, &.MuiButton-text.MuiButton-colorInherit': BTN.tertiaryGray,
          '&[data-lds-hierarchy="tertiary-color"], &.MuiButton-text.MuiButton-colorPrimary': BTN.tertiaryColor,
          '&[data-lds-hierarchy^="tertiary"][data-lds-destructive="true"], &.MuiButton-text.MuiButton-colorError': BTN.tertiaryDanger,
          /* link */
          '&[data-lds-hierarchy="link-color"]': BTN.linkColor,
          '&[data-lds-hierarchy="link-gray"]': BTN.linkGray,
          '&[data-lds-hierarchy^="link"][data-lds-destructive="true"]': BTN.linkDanger,
          '&[data-lds-hierarchy^="link"]': { padding: 0, minHeight: 0, height: 'auto', border: 0, boxShadow: 'none' },
          '&.MuiButton-loading': { cursor: 'progress' },
        },
      },
    },

    /* ---------------- IconButton: same hierarchies and sizes as Button, square ---------------- */
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: tv('radius.medium'), border: '1px solid transparent', color: tv('color.icon.subtle'), padding: 0,
          width: tv('size.control'), height: tv('size.control'),
          '&[data-lds-size="xs"]': { width: tv('size.control.xsmall'), height: tv('size.control.xsmall'), borderRadius: tv('radius.small-medium') },
          '&[data-lds-size="sm"]': { width: tv('size.control.compact'), height: tv('size.control.compact') },
          '&[data-lds-size="lg"]': { width: tv('size.control.large'), height: tv('size.control.large') },
          '&[data-lds-size="xl"]': { width: tv('size.control.xlarge'), height: tv('size.control.xlarge') },
          // Raw MUI IconButton only: wrapper hierarchies define their own hover colours.
          '&:not([data-lds-hierarchy])': { [S.hover]: { background: tv('color.background.neutral'), color: tv('color.text.subtle') } },
          [S.focus]: focusOutline,
          '&[data-lds-hierarchy="primary"]': BTN.primary,
          '&[data-lds-hierarchy="primary"][data-lds-destructive="true"]': BTN.primaryDanger,
          '&[data-lds-hierarchy="secondary-gray"]': { ...BTN.secondaryGray, color: tv('color.icon') },
          '&[data-lds-hierarchy="secondary-color"]': BTN.secondaryColor,
          '&[data-lds-hierarchy^="secondary"][data-lds-destructive="true"]': BTN.secondaryDanger,
          '&[data-lds-hierarchy="tertiary-gray"]': { ...BTN.tertiaryGray, color: tv('color.icon.subtle') },
          '&[data-lds-hierarchy="tertiary-color"]': BTN.tertiaryColor,
          '&[data-lds-hierarchy^="tertiary"][data-lds-destructive="true"]': BTN.tertiaryDanger,
          '&[data-lds-hierarchy="inverse"]': { color: tv('color.text.inverse'), [S.hover]: { background: tv('color.interaction.inverse.hovered'), color: tv('color.text.inverse') } },
          '&.Mui-disabled': { color: tv('color.text.disabled') },
        },
      },
    },

    /* ---------------- Checkbox and Radio: sm 16 / md 20 boxes drawn by the wrapper ---------------- */
    MuiCheckbox: {
      // Every MUI checkbox (also those MUI X renders inside trees, grids and panels) draws the Lumber box, not Material's icon.
      defaultProps: { disableRipple: true, icon: LDS_CBX(), checkedIcon: LDS_CBX('check'), indeterminateIcon: LDS_CBX('dash') },
      styleOverrides: {
        root: {
          padding: 0, borderRadius: tv('radius.small'), '&:hover': { background: 'transparent' },
          '& .lds-cbx': { display: 'grid', placeItems: 'center', width: `${tv('space.200')}`, height: `${tv('space.200')}`, borderRadius: tv('radius.small'), border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), color: tv('color.icon.inverse'), transition: `background-color ${tv('motion.duration.fast')}, border-color ${tv('motion.duration.fast')}` },
          '&[data-lds-size="md"] .lds-cbx': { width: `${tv('space.250')}`, height: `${tv('space.250')}`, borderRadius: tv('radius.small-medium') },
          '&[data-lds-size="md"] .lds-cbx svg': { width: `${tv('space.175')}`, height: `${tv('space.175')}` },
          [`${S.hover.split(', ').map(x => x + ' .lds-cbx').join(', ')}`]: { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest') },
          '&.Mui-checked .lds-cbx, &.MuiCheckbox-indeterminate .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold') },
          '&.Mui-checked:hover .lds-cbx, &.Mui-checked[data-lds-state="hover"] .lds-cbx, &.MuiCheckbox-indeterminate:hover .lds-cbx, &.MuiCheckbox-indeterminate[data-lds-state="hover"] .lds-cbx': { background: tv('color.background.brand.bold.hovered'), borderColor: tv('color.background.brand.bold.hovered') },
          '&.Mui-disabled .lds-cbx': { background: tv('color.background.neutral'), borderColor: tv('color.border') },
          '&.Mui-disabled.Mui-checked .lds-cbx, &.Mui-disabled.MuiCheckbox-indeterminate .lds-cbx': { background: tv('color.background.brand.bold.disabled'), borderColor: 'transparent' },
          '&:has(input:focus-visible) .lds-cbx, &[data-lds-state="focus"] .lds-cbx': focusOutline,
        },
      },
    },
    MuiRadio: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          padding: 0, '&:hover': { background: 'transparent' },
          '& .lds-rdo': { display: 'grid', placeItems: 'center', width: `${tv('space.200')}`, height: `${tv('space.200')}`, borderRadius: '50%', border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), transition: `border-color ${tv('motion.duration.fast')}` },
          '&[data-lds-size="md"] .lds-rdo': { width: `${tv('space.250')}`, height: `${tv('space.250')}` },
          '&:hover .lds-rdo, &[data-lds-state="hover"] .lds-rdo': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest') },
          '&.Mui-checked .lds-rdo': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest') },
          '&.Mui-checked .lds-rdo::after': { content: '""', width: `${tv('space.075')}`, height: `${tv('space.075')}`, borderRadius: '50%', background: tv('color.background.brand.bold') },
          '&[data-lds-size="md"].Mui-checked .lds-rdo::after': { width: `${tv('space.100')}`, height: `${tv('space.100')}` },
          '&.Mui-disabled .lds-rdo': { background: tv('color.background.neutral'), borderColor: tv('color.border') },
          '&.Mui-disabled.Mui-checked .lds-rdo::after': { background: tv('color.icon.disabled') },
          '&:has(input:focus-visible) .lds-rdo, &[data-lds-state="focus"] .lds-rdo': focusOutline,
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: { marginLeft: 0, marginRight: 0, gap: `${tv('space.125')}`, alignItems: 'flex-start',
          '& .MuiCheckbox-root, & .MuiRadio-root': { marginTop: `${tv('space.025')}` } },
        label: { font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'),
          '&.Mui-disabled': { color: tv('color.text.disabled') } },
      },
    },

    /* ---------------- Switch: sm 36x20 (thumb 16, default), md 44x24 (thumb 20) ----------------
       MUI's small size variant sets its own padding and slide; these selectors match its specificity and win. */
    MuiSwitch: {
      defaultProps: { disableRipple: true, size: 'small' },
      styleOverrides: {
        root: { width: `${tv('size.control.large')}`, height: `${tv('space.300')}`, padding: 0, overflow: 'visible',
          '& .MuiSwitch-thumb': { width: `${tv('space.250')}`, height: `${tv('space.250')}` },
          '& .MuiSwitch-switchBase.Mui-checked': { transform: `translateX(${tv('space.250')})` },
          '&.MuiSwitch-sizeSmall': { width: `${tv('size.control.compact')}`, height: `${tv('space.250')}`, padding: 0,
            '& .MuiSwitch-thumb': { width: `${tv('space.200')}`, height: `${tv('space.200')}` },
            '& .MuiSwitch-switchBase': { padding: `${tv('space.025')}` },
            '& .MuiSwitch-switchBase.Mui-checked': { transform: `translateX(${tv('space.200')})` } },
          [`&:hover .MuiSwitch-track, &[data-lds-state="hover"] .MuiSwitch-track`]: { background: tv('color.border.input.hovered') },
          [`&:hover .Mui-checked + .MuiSwitch-track, &[data-lds-state="hover"] .Mui-checked + .MuiSwitch-track`]: { background: tv('color.background.brand.bold.hovered') },
          '&[data-lds-state="focus"] .MuiSwitch-track': focusOutline },
        switchBase: { padding: `${tv('space.025')}`, top: 0, left: 0, transitionProperty: 'transform', '&:hover, &.Mui-checked:hover': { background: 'transparent' },
          // forceState lands on the switch base (MUI forwards extra props there), so forced rules target its sibling track.
          '&[data-lds-state="hover"] + .MuiSwitch-track': { background: tv('color.border.input.hovered') },
          '&.Mui-checked[data-lds-state="hover"] + .MuiSwitch-track': { background: tv('color.background.brand.bold.hovered') },
          '&[data-lds-state="focus"] + .MuiSwitch-track': focusOutline,
          '&.Mui-checked': { color: tv('color.icon.inverse'),
          '& + .MuiSwitch-track': { opacity: 1, background: tv('color.background.brand.bold') } },
          '&.Mui-disabled + .MuiSwitch-track': { opacity: 1, background: tv('color.background.neutral') },
          '&.Mui-disabled.Mui-checked + .MuiSwitch-track': { background: tv('color.background.brand.bold.disabled') },
          '&.Mui-disabled .MuiSwitch-thumb': { color: tv('color.icon.inverse') },
          '&.Mui-focusVisible + .MuiSwitch-track': focusOutline },
        thumb: { boxShadow: tv('elevation.shadow.thumb'), color: tv('color.icon.inverse') },
        track: { borderRadius: tv('radius.full'), opacity: 1, background: tv('color.border.bold'), transition: `background-color ${tv('motion.duration.fast')}` },
      },
    },

    /* ---------------- Chip = Badge (Figma LDS Badges). Colour sets CSS variables; variant, shape and size consume them. ---------------- */
    MuiChip: {
      styleOverrides: {
        root: {
          height: 'auto', border: '1px solid', fontWeight: tv('font.weight.medium'), letterSpacing: tv('font.letter-spacing'), maxWidth: '100%', gap: `${tv('space.075')}`, verticalAlign: 'middle',
          ...BADGE_COLORS,
          '& .MuiChip-label': { padding: 0, overflow: 'hidden', textOverflow: 'ellipsis' },
          '& .MuiChip-icon': { margin: 0, color: 'var(--b-dot)', flex: 'none' },
          '& .lds-badge-dot': { width: `${tv('space.075')}`, height: `${tv('space.075')}`, borderRadius: '50%', background: 'var(--b-dot)', flex: 'none' },
          '& .MuiChip-avatar': { margin: 0, width: `${tv('space.200')}`, height: `${tv('space.200')}`, fontSize: `${tv('font.size.4xs')}` },
          '& .MuiChip-deleteIcon': { margin: 0, color: 'var(--b-dot)', width: `${tv('size.icon.small')}`, height: `${tv('size.icon.small')}`, padding: `${tv('space.025')}`, borderRadius: tv('radius.small'), '&:hover': { color: 'var(--b-fg)', background: 'var(--b-bd)' } },
          /* sizes (Figma): sm 1.375rem (0.125rem 0.5rem, 12/18), md 1.5rem (0.125rem 0.625rem, 14/20), lg 1.75rem (0.25rem 0.75rem, 14/20); padding includes the 1px border */
          '&[data-lds-size="sm"]': { padding: `${tv('space.0125')} ${tv('space.0875')}`, fontSize: `${tv('font.size.xs')}`, lineHeight: `${tv('font.line-height.badge')}`, gap: `${tv('space.050')}` },
          '&[data-lds-size="md"]': { padding: `${tv('space.0125')} ${tv('space.1125')}`, fontSize: `${tv('font.size.md')}`, lineHeight: `${tv('font.line-height.sm')}` },
          '&[data-lds-size="lg"]': { padding: `${tv('space.0375')} ${tv('space.1375')}`, fontSize: `${tv('font.size.md')}`, lineHeight: `${tv('font.line-height.sm')}` },
          '&[data-lds-shape="square"][data-lds-size="sm"]': { paddingInline: `${tv('space.0625')}` },
          '&[data-lds-shape="square"][data-lds-size="md"]': { paddingInline: `${tv('space.0875')}` },
          '&[data-lds-shape="square"][data-lds-size="lg"]': { paddingInline: `${tv('space.1125')}` },
          '&[data-lds-close="true"]': { paddingRight: `${tv('space.0375')}`, gap: `${tv('space.025')}` },
          // Icon only: a circle (pill) or square with the icon centred. MUI's empty label and the icon's margins are removed.
          '&[data-lds-icon-only="true"]': { justifyContent: 'center', gap: 0, '& .MuiChip-label': { display: 'none' }, '& .MuiChip-icon': { margin: 0 } },
          '&[data-lds-icon-only="true"][data-lds-size="sm"]': { padding: `${tv('space.0375')}` },
          '&[data-lds-icon-only="true"][data-lds-size="md"]': { padding: `${tv('space.0625')}` },
          '&[data-lds-icon-only="true"][data-lds-size="lg"]': { padding: `${tv('space.0875')}` },
          '&[data-lds-count="true"]': { justifyContent: 'center', paddingInline: `${tv('space.0625')}`, minWidth: 'calc(var(--b-h) * 1)' },
          '&[data-lds-count="true"][data-lds-size="sm"]': { '--b-h': tv('component.badge.count.sm') }, '&[data-lds-count="true"][data-lds-size="md"]': { '--b-h': tv('component.badge.count.md') }, '&[data-lds-count="true"][data-lds-size="lg"]': { '--b-h': tv('component.badge.count.lg') },
          /* shapes */
          '&[data-lds-shape="pill"]': { borderRadius: tv('radius.full') },
          '&[data-lds-shape="square"]': { borderRadius: tv('radius.small-medium') },
          /* variants */
          '&[data-lds-variant="subtle"]': { background: 'var(--b-bg)', borderColor: 'var(--b-bd)', color: 'var(--b-fg)' },
          '&[data-lds-variant="outline"]': { background: 'transparent', borderWidth: `${tv('border.width.medium')}`, borderColor: 'var(--b-solid)', color: 'var(--b-fg)', marginBlock: `calc(${tv('border.width')} - ${tv('border.width.medium')})` },
          '&[data-lds-variant="bold"]': { background: 'var(--b-bold, var(--b-solid))', borderColor: 'var(--b-bold, var(--b-solid))', color: tv('color.text.inverse'), '& .lds-badge-dot, & .MuiChip-icon, & .MuiChip-deleteIcon': { color: tv('color.text.inverse'), background: 'currentColor' } },
          '&[data-lds-variant="modern"]': { background: tv('elevation.surface'), borderColor: tv('color.border.bold'), color: tv('color.text.subtle'), boxShadow: tv('elevation.shadow.xs'), '& .lds-badge-dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}` } },
          '&[data-lds-variant="bold"] .lds-badge-dot': { background: tv('color.text.inverse') },
        },
      },
    },

    /* ---------------- Avatar: Figma sizes xs 24 · sm 32 · md 40 · lg 48 · xl 56 · 2xl 64; brand tint (product) ---------------- */
    MuiAvatar: {
      styleOverrides: {
        root: { background: tv('color.background.selected'), color: tv('color.text.selected'), fontWeight: tv('font.weight.semibold'), letterSpacing: 0, overflow: 'visible',
          '& img': { borderRadius: '50%' },
          '&[data-lds-size="xs"]': { width: `${tv('space.300')}`, height: `${tv('space.300')}`, fontSize: `${tv('font.size.2xs')}` },
          '&[data-lds-size="sm"]': { width: `${tv('size.control.xsmall')}`, height: `${tv('size.control.xsmall')}`, fontSize: `${tv('font.size.xs')}` },
          '&[data-lds-size="md"]': { width: `${tv('size.control')}`, height: `${tv('size.control')}`, fontSize: `${tv('font.size.md')}` },
          '&[data-lds-size="lg"]': { width: `${tv('size.control.xlarge')}`, height: `${tv('size.control.xlarge')}`, fontSize: `${tv('font.size.lg')}` },
          '&[data-lds-size="xl"]': { width: `${tv('size.row')}`, height: `${tv('size.row')}`, fontSize: `${tv('font.size.xl')}` },
          '&[data-lds-size="2xl"]': { width: `${tv('space.800')}`, height: `${tv('space.800')}`, fontSize: `${tv('font.size.2xl')}` },
          '&[data-lds-placeholder="true"]': { background: tv('color.background.neutral'), color: tv('color.icon.subtle') },
          '& .lds-avatar-status': { position: 'absolute', right: 0, bottom: 0, width: tv('component.avatar.status'), height: tv('component.avatar.status'), minWidth: `${tv('space.075')}`, minHeight: `${tv('space.075')}`, borderRadius: '50%', boxShadow: `0 0 0 ${tv('border.width.medium')} ${tv('elevation.surface')}`, background: tv('color.icon.subtlest') },
          '& .lds-avatar-status[data-status="online"]': { background: tv('color.background.success.bold') },
          '& .lds-avatar-status[data-status="away"]': { background: tv('palette.yellow.500') },
          '& .lds-avatar-status[data-status="busy"]': { background: tv('color.icon.danger') } },
      },
    },
    MuiAvatarGroup: { styleOverrides: { avatar: { border: `${tv('border.width.selected')} solid ${tv('elevation.surface')}`, '&.MuiAvatar-colorDefault': { background: tv('color.background.neutral'), color: tv('color.text.subtle') } } } },

    /* ---------------- Link ---------------- */
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: { root: { color: tv('color.link'), fontWeight: tv('font.weight.medium'), letterSpacing: tv('font.letter-spacing'), cursor: 'pointer',
        '&:hover, &[data-lds-state="hover"]': { color: tv('color.link.pressed'), textDecoration: 'underline' }, '&.Mui-focusVisible, &:focus-visible, &[data-lds-state="focus"]': { ...focusOutline, borderRadius: tv('radius.xsmall') } } },
    },

    /* ---------------- Feedback atoms ---------------- */
    MuiCircularProgress: { defaultProps: { color: 'inherit', thickness: 4.5 } },
    MuiLinearProgress: {
      styleOverrides: { root: { height: `${tv('space.100')}`, borderRadius: tv('radius.full'), background: tv('color.background.neutral') },
        bar: { borderRadius: tv('radius.full'), background: `var(--lds-progress-tone, ${tv('color.background.brand.bold')})` } },
    },
    MuiSkeleton: {
      defaultProps: { animation: 'wave' },
      styleOverrides: { root: { background: tv('color.background.neutral'), transform: 'none',
        '&::after': { background: `linear-gradient(90deg, transparent, ${tv('color.background.neutral.subtle')}, transparent)` } },
        text: { borderRadius: tv('radius.small-medium') }, rounded: { borderRadius: tv('radius.medium') } },
    },
    MuiTooltip: {
      defaultProps: { arrow: true, enterDelay: 200, placement: 'top' },
      styleOverrides: {
        tooltip: { background: tv('color.background.inverse'), color: tv('color.text.inverse'), font: tv('font.body.small'), letterSpacing: tv('font.letter-spacing'),
          lineHeight: tv('font.line-height.comfortable'), padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.medium'), boxShadow: tv('elevation.shadow.lg'), maxWidth: `${tv('size.tooltip.max')}` },
        arrow: { color: tv('color.background.inverse') },
        popper: { '& .lds-tt-title': { display: 'block', fontWeight: tv('font.weight.semibold'), color: tv('color.text.inverse') }, '& .lds-tt-title + .lds-tt-body': { display: 'block', marginTop: `${tv('space.050')}`, fontWeight: tv('font.weight.medium'), color: tv('color.text.disabled') } },
      },
    },
    MuiDivider: { styleOverrides: { root: { borderColor: tv('color.border') } } },
    /* ================= Molecules: fields ================= */
    MuiFormControl: { styleOverrides: { root: { gap: `${tv('space.075')}`, minWidth: 0, verticalAlign: 'top' } } },
    MuiFormLabel: { styleOverrides: { root: FIELD_LABEL, asterisk: { color: tv('color.icon.danger') } } },
    // Raw MUI <TextField label>: the label sits above the box like the Lumber Field (no floating label).
    MuiInputLabel: { defaultProps: { shrink: true }, styleOverrides: { root: { ...FIELD_LABEL, position: 'relative', transform: 'none', maxWidth: 'none', pointerEvents: 'auto', whiteSpace: 'normal' } } },
    MuiFormHelperText: { styleOverrides: { root: { ...FIELD_MSG, '&.Mui-error': { color: tv('color.text.danger'), fontWeight: tv('font.weight.medium') }, '& svg': { flex: 'none', marginTop: `${tv('space.0125')}` } } } },
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: {
        root: { '&.MuiInputBase-multiline > .MuiInputBase-input': { minHeight: tv('component.textarea.min'), resize: 'vertical', lineHeight: tv('font.line-height.relaxed') }, ...FIELD, '&.MuiInputBase-multiline, &.lds-textarea': { padding: `${tv('space.100')} ${tv('space.150')}`, alignItems: 'stretch' },
          '&.lds-textarea textarea': { minHeight: tv('component.textarea.min'), resize: 'vertical', lineHeight: tv('font.line-height.relaxed') }, '&.MuiInputBase-adornedStart, &.MuiInputBase-adornedEnd': { paddingInline: `${tv('space.150')}` } },
        input: { padding: 0, height: 'auto', minHeight: `${tv('space.250')}`, font: 'inherit', letterSpacing: 'inherit', color: 'inherit',
          '&::placeholder': { color: tv('color.text.placeholder'), opacity: 1, fontWeight: tv('font.weight.regular') }, '&.Mui-disabled': { WebkitTextFillColor: tv('color.text.disabled'), cursor: 'not-allowed' },
          '&[type=search]::-webkit-search-cancel-button': { display: 'none' }, '&.lds-numeric': { textAlign: 'right', fontVariantNumeric: 'tabular-nums' } },
        notchedOutline: { display: 'none' },
      },
    },
    MuiInputAdornment: { styleOverrides: { root: { margin: 0, height: 'auto', maxHeight: 'none', color: tv('color.text.placeholder'), '& .MuiTypography-root': { font: tv('font.body'), color: tv('color.text.subtlest') } },
      positionStart: { marginRight: 0 }, positionEnd: { marginLeft: 0 } } },
    MuiAutocomplete: {
      defaultProps: { popupIcon: null },
      styleOverrides: {
        paper: { ...MENU_PAPER, marginTop: `${tv('space.075')}` },
        listbox: { padding: `${tv('space.075')}`, maxHeight: `${tv('size.settings.label')}`, '& .MuiAutocomplete-option': MENU_OPTION },
        groupLabel: { position: 'static', padding: `${tv('space.125')} ${tv('space.125')} ${tv('space.050')}`, font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), lineHeight: tv('font.line-height.snug'), color: tv('color.text.subtle'), background: 'transparent' },
        groupUl: { '& .MuiAutocomplete-option': { paddingLeft: `${tv('space.125')}` } },
        noOptions: { padding: `${tv('space.200')}`, textAlign: 'center', font: tv('font.body'), color: tv('color.text.subtlest') },
        loading: { padding: `${tv('space.200')}`, textAlign: 'center', font: tv('font.body'), color: tv('color.text.subtlest') },
        inputRoot: { '&.MuiOutlinedInput-root': { padding: `0 ${tv('space.150')}`, paddingRight: tv('component.select.end'), gap: `${tv('space.075')}`, flexWrap: 'wrap' },
          '&.MuiOutlinedInput-root .MuiAutocomplete-input': { padding: `${tv('space.100')} 0`, minWidth: `${tv('size.control.xlarge')}` } },
        endAdornment: { right: `${tv('space.100')}`, display: 'flex', alignItems: 'center' },
        clearIndicator: { padding: `${tv('space.050')}`, color: tv('color.text.placeholder'), borderRadius: '50%', visibility: 'visible' },
        tag: { margin: 0 },
      },
    },

    /* ================= Molecules: selection and navigation ================= */
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 0, '&[data-lds-type="underline"], &[data-lds-type="underline-filled"]': { borderBottom: `1px solid ${tv('color.border')}` },
          '&[data-lds-orientation="vertical"]': { borderBottom: 0 } },
        // Long tab rows scroll sideways (scrollbar hidden) instead of MUI's measured scroll buttons.
        scroller: { overflowX: 'auto !important' as 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } },
        list: { gap: `${tv('space.100')}`, '&.MuiTabs-vertical': { gap: `${tv('space.025')}` } },
        indicator: { display: 'none' },
      },
    },
    MuiTab: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: {
        minHeight: 0, minWidth: 0, padding: `${tv('space.150')}`, gap: `${tv('space.100')}`, textTransform: 'none', font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), opacity: 1,
        '&[data-lds-size="md"]': { fontSize: `${tv('font.size.lg')}`, lineHeight: tv('font.line-height.relaxed') },
        [S.hover]: { color: tv('color.text') },
        '&.Mui-selected': { color: tv('color.text.brand') },
        // Underline types: a bar under the selected tab (0.125rem; 0.1875rem on page-level bars).
        '.MuiTabs-root[data-lds-orientation="horizontal"][data-lds-type^="underline"] &.Mui-selected::after': { content: '""', position: 'absolute', left: 0, right: 0, bottom: 0, height: `${tv('space.025')}`, borderRadius: `${tv('radius.xsmall')} ${tv('radius.xsmall')} 0 0`, background: tv('color.background.brand.bold') },
        '.MuiTabs-root[data-lds-orientation="horizontal"][data-lds-type="underline-filled"] &.Mui-selected::after, .MuiTabs-root[data-lds-orientation="horizontal"][data-lds-size="md"][data-lds-type^="underline"] &.Mui-selected::after': { height: `${tv('space.0375')}`, borderRadius: 0 },
        '&.Mui-focusVisible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)`, borderRadius: tv('radius.small') },
        '&.Mui-disabled': { color: tv('color.text.disabled') },
        // underline-filled: page-level bar, tinted active tab (product, = Figma "Underline filled")
        '.MuiTabs-root[data-lds-type="underline-filled"] &.Mui-selected': { background: tv('color.background.information') },
        // button brand / button gray (Figma): pill-less 6px buttons, no underline
        '.MuiTabs-root[data-lds-type="button-brand"] &, .MuiTabs-root[data-lds-type="button-gray"] &': { padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.small-medium') },
        '.MuiTabs-root[data-lds-type="button-brand"] &.Mui-selected': { background: tv('color.background.selected'), color: tv('color.text.selected') },
        '.MuiTabs-root[data-lds-type="button-gray"] &.Mui-selected': { background: tv('color.background.neutral'), color: tv('color.text') },
        '.MuiTabs-root[data-lds-orientation="vertical"] &': { justifyContent: 'flex-start', textAlign: 'left', padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.small-medium'), alignItems: 'center' },
        '.MuiTabs-root[data-lds-orientation="vertical"][data-lds-type^="underline"] &': { borderRadius: 0, borderLeft: `${tv('border.width.selected')} solid transparent` },
        '.MuiTabs-root[data-lds-orientation="vertical"][data-lds-type^="underline"] &.Mui-selected': { borderLeftColor: tv('color.background.brand.bold'), background: tv('color.background.information') },
        '& .lds-tab__count': { margin: 0 },
      } },
    },
    MuiToggleButtonGroup: {
      styleOverrides: { root: {
        // Fixed outer height (sm 2.25rem / md 2.5rem); segments fill it whatever the track padding or border.
        boxSizing: 'border-box', height: tv('size.control.compact'), alignItems: 'stretch', '&[data-lds-size="md"]': { height: tv('size.control') },
        gap: `${tv('space.025')}`, padding: `${tv('space.050')}`, borderRadius: tv('radius.medium'), background: tv('color.background.neutral'), verticalAlign: 'middle',
        '&[data-lds-full-width="true"]': { display: 'flex', width: '100%', '& .MuiToggleButton-root': { flex: 1 } },
        '&[data-lds-variant="bordered"]': { gap: 0, padding: 0, background: tv('elevation.surface'), border: `1px solid ${tv('color.border.bold')}`, boxShadow: tv('elevation.shadow.xs'), overflow: 'hidden' },
        '&[data-lds-variant="dark"]': { gap: `${tv('space.050')}`, background: tv('elevation.surface'), border: `1px solid ${tv('color.border')}` },
      }, grouped: { margin: 0, border: 0, borderRadius: tv('radius.small-medium'), '&.MuiToggleButtonGroup-middleButton, &.MuiToggleButtonGroup-lastButton, &.MuiToggleButtonGroup-firstButton': { borderRadius: tv('radius.small-medium'), marginLeft: 0, borderLeft: 0 } } },
    },
    MuiToggleButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: {
        gap: `${tv('space.100')}`, minHeight: 0, height: 'auto', padding: `0 ${tv('space.150')}`, border: 0, textTransform: 'none', font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), whiteSpace: 'nowrap',
        '.MuiToggleButtonGroup-root[data-lds-size="md"] &': { padding: `0 ${tv('space.175')}` },
        [S.hover]: { color: tv('color.text'), background: 'transparent' },
        '&.Mui-selected, &.Mui-selected:hover': { background: tv('elevation.surface'), color: tv('color.text.subtle'), boxShadow: tv('elevation.shadow.sm') },
        '&.Mui-focusVisible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, zIndex: 1 },
        '&.Mui-disabled': { color: tv('color.text.disabled'), border: 0 },
        '&.lds-seg--icon': { paddingInline: `${tv('space.100')}` },
        // bordered (Figma button group; product connected segmented): 36/40 tall, 1px dividers, tinted active
        '.MuiToggleButtonGroup-root[data-lds-variant="bordered"] &': { padding: `0 ${tv('space.200')}`, borderRadius: '0 !important', color: tv('color.text.subtle') },
        '.MuiToggleButtonGroup-root[data-lds-variant="bordered"] & + &': { borderLeft: `1px solid ${tv('color.border.bold')}` },
        '.MuiToggleButtonGroup-root[data-lds-variant="bordered"] &:hover:not(.Mui-disabled), .MuiToggleButtonGroup-root[data-lds-variant="bordered"] &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle'), color: tv('color.text.subtle') },
        '.MuiToggleButtonGroup-root[data-lds-variant="bordered"] &.Mui-selected': { background: tv('color.background.brand.subtlest'), color: tv('color.text.selected'), boxShadow: 'none' },
        '.MuiToggleButtonGroup-root[data-lds-variant="bordered"] &.Mui-focusVisible, .MuiToggleButtonGroup-root[data-lds-variant="bordered"] &[data-lds-state="focus"]': { outlineOffset: `calc(${tv('space.025')} * -1)` },
        // dark (product onboarding): dark fill, white text when active
        '.MuiToggleButtonGroup-root[data-lds-variant="dark"] &.Mui-selected, .MuiToggleButtonGroup-root[data-lds-variant="dark"] &.Mui-selected:hover': { background: tv('color.background.inverse.bold'), color: tv('color.text.inverse'), boxShadow: 'none' },
        '.MuiToggleButtonGroup-root[data-lds-variant="dark"] &:hover:not(.Mui-selected):not(.Mui-disabled), .MuiToggleButtonGroup-root[data-lds-variant="dark"] &[data-lds-state="hover"]:not(.Mui-selected)': { background: tv('color.background.neutral.subtle') },
      } },
    },
    MuiBreadcrumbs: { styleOverrides: {
      root: { '& .MuiBreadcrumbCollapsed-root': { margin: 0, borderRadius: tv('radius.small'), background: tv('color.background.neutral'), color: tv('color.text.subtle') } },
      ol: { gap: `${tv('space.050')}` }, separator: { margin: 0, color: tv('color.icon.subtlest') },
      li: { display: 'flex', alignItems: 'center', font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'),
        '& .lds-crumb': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, padding: `${tv('space.025')} ${tv('space.050')}`, border: 0, borderRadius: tv('radius.small'), background: 'none', font: 'inherit', color: tv('color.text.subtlest'), cursor: 'pointer', textDecoration: 'none',
          '&:hover, &[data-lds-state="hover"]': { color: tv('color.text'), background: tv('color.background.neutral') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
        '& [aria-current="page"]': { padding: `${tv('space.025')} ${tv('space.050')}`, color: tv('color.text.brand') } }, } },
    MuiPagination: { styleOverrides: { ul: { gap: `${tv('space.025')}`, flexWrap: 'nowrap' } } },
    MuiPaginationItem: {
      styleOverrides: { root: {
        minWidth: tv('size.control.compact'), height: tv('size.control.compact'), margin: 0, padding: `0 ${tv('space.100')}`, borderRadius: tv('radius.medium'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums',
        [S.hover]: { background: tv('color.background.neutral') },
        '&.Mui-selected, &.Mui-selected:hover': { background: tv('color.background.neutral'), color: tv('color.text'), fontWeight: tv('font.weight.semibold') },
        '&.Mui-focusVisible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, background: 'transparent' },
        '&.Mui-disabled': { opacity: 1, color: tv('color.text.disabled') },
        '&.MuiPaginationItem-previousNext': { gap: `${tv('space.075')}`, color: tv('color.text.subtle'), fontWeight: tv('font.weight.semibold') },
      }, ellipsis: { height: 'auto', color: tv('color.text.subtlest') }, icon: { fontSize: 'inherit', margin: 0 } },
    },
    MuiStepper: { styleOverrides: { root: { gap: `${tv('space.100')}`, '&.MuiStepper-vertical': { gap: 0 } } } },
    MuiStep: { styleOverrides: { root: { padding: 0 } } },
    MuiStepConnector: { styleOverrides: {
      root: { flex: `0 0 ${tv('size.control.xlarge')}`, '.lds-stepper--stretch &': { flex: '1 1 auto', minWidth: `${tv('space.200')}` }, '&.MuiStepConnector-vertical': { marginLeft: `${tv('space.1375')}`, flex: 'none' } },
      line: { borderColor: tv('color.border'), borderTopWidth: `${tv('border.width.selected')}`, borderRadius: '1px', '.Mui-completed > &, .Mui-active > &': { borderColor: tv('color.background.brand.bold') } },
      vertical: { '& .MuiStepConnector-line': { minHeight: `${tv('space.300')}`, borderTopWidth: 0, borderLeftWidth: `${tv('border.width.selected')}` } } } },
    MuiStepLabel: { styleOverrides: {
      root: { gap: `${tv('space.100')}`, padding: 0, '&.Mui-disabled': { cursor: 'default' } }, iconContainer: { padding: 0 },
      // Upcoming steps: subtlest grey (passes 4.5:1 on white and on the grey sub-navigation bar).
      label: { font: tv('font.body.large'), fontWeight: tv('font.weight.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), whiteSpace: 'nowrap',
        '&.Mui-active, &.Mui-completed': { color: tv('color.text'), fontWeight: tv('font.weight.medium') } },
      labelContainer: { '& .lds-step__desc': { display: 'block', font: tv('font.body'), color: tv('color.text.subtlest'), whiteSpace: 'normal' } } } },
    MuiMenu: { styleOverrides: { paper: { ...MENU_PAPER, minWidth: `${tv('size.menu.min')}`, marginTop: `${tv('space.075')}` }, list: { padding: `${tv('space.075')}` } } },
    MuiMenuItem: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: {
        gap: `${tv('space.125')}`, minHeight: 'auto', padding: `${tv('space.125')} ${tv('space.150')}`, borderRadius: tv('radius.small-medium'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'),
        '&:hover, &.Mui-focusVisible, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') },
        '&.Mui-focusVisible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
        '& .lds-icon': { color: tv('color.text.placeholder') },
        '&.is-destructive, &.is-destructive .lds-icon': { color: tv('color.icon.danger') },
        '&.is-destructive:hover': { background: tv('color.background.danger.subtlest') },
        '&.Mui-disabled': { opacity: 1, color: tv('color.text.disabled') },
        '& .lds-menu__shortcut': { marginLeft: 'auto', paddingLeft: `${tv('space.200')}`, font: tv('font.body.small'), color: tv('color.text.subtlest') },
        '& .lds-menu__desc': { display: 'block', font: tv('font.body'), color: tv('color.text.subtlest') },
      } },
    },
    MuiPopover: { styleOverrides: { paper: { ...MENU_PAPER, marginTop: `${tv('space.075')}` } } },
    MuiButtonGroup: {
      defaultProps: { disableRipple: true, disableElevation: true },
      styleOverrides: { root: { boxShadow: tv('elevation.shadow.xs'), borderRadius: tv('radius.medium'), '& .MuiButton-root': { boxShadow: 'none' } },
        grouped: { minWidth: 0 },
        firstButton: { borderTopRightRadius: 0, borderBottomRightRadius: 0, '&[data-lds-hierarchy="primary"]': { borderRightColor: tv('color.background.selected.hovered') } },
        lastButton: { borderTopLeftRadius: 0, borderBottomLeftRadius: 0, paddingInline: 0, width: tv('size.control'), marginLeft: '-1px', '&[data-lds-size="sm"]': { width: tv('size.control.compact') }, '&[data-lds-size="xs"]': { width: `${tv('size.control.xxsmall')}` } } },
    },

    /* ================= Organisms: data and overlays ================= */
    MuiDataGrid: {
      styleOverrides: {
        root: { border: 0, borderRadius: 0, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'),
          '--DataGrid-rowBorderColor': tv('color.border.bold'), '--DataGrid-containerBackground': tv('color.background.neutral.subtle'), '--DataGrid-pinnedBackground': tv('elevation.surface'),
          '& .MuiDataGrid-withBorderColor': { borderColor: tv('color.border.bold') },
          // Tint for MUI X's own pinned-column scroll shadow (see cellEmpty below): slate instead of black.
          '& .MuiDataGrid-scrollShadow': { '--color': '17, 25, 39', '--opacity': '0.2', '--length': tv('space.100') },
          // Product header: #f8fafc across the header row, pinned header cells and the scrollbar/filler gaps (v9 ignores containerBackground here).
          '& .MuiDataGrid-columnHeaders .MuiDataGrid-row--borderBottom, & .MuiDataGrid-columnHeader, & .MuiDataGrid-columnHeaders .MuiDataGrid-filler, & .MuiDataGrid-scrollbarFiller--header': { background: tv('color.background.neutral.subtle') } },
        columnHeader: { padding: `0 ${tv('space.150')}`, '&:focus, &:focus-within': { outline: 'none' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
          '&.MuiDataGrid-columnHeader--sorted .MuiDataGrid-columnHeaderTitle': { color: tv('color.text') }, '&.MuiDataGrid-columnHeader--sorted .MuiDataGrid-iconButtonContainer': { color: tv('color.icon.brand') } },
        columnHeaderTitle: { font: tv('font.heading.xsmall'), color: tv('color.text.subtlest') },
        aggregationColumnHeaderLabel: { display: 'none' },
        cell: { padding: `0 ${tv('space.150')}`, display: 'flex', alignItems: 'center', '&:focus, &:focus-within': { outline: 'none' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
          '&.lds-cell--num': { justifyContent: 'flex-end', fontVariantNumeric: 'tabular-nums' } },
        row: { '&:hover, &.Mui-hovered': { background: tv('color.background.brand.subtlest') }, '&.Mui-selected, &.Mui-selected:hover': { background: tv('color.background.brand.subtlest') },
          '&:has(.MuiDataGrid-groupingCriteriaCell)': { background: tv('color.background.neutral'), fontWeight: tv('font.weight.semibold'), color: tv('color.text') } },
        'pinnedRows--bottom': { '& .MuiDataGrid-row, & .MuiDataGrid-cell': { background: tv('color.background.neutral.hovered'), fontWeight: tv('font.weight.semibold'), color: tv('color.text') } },
        // Pinned columns use MUI X's own scroll shadow (pinnedColumnsSectionSeparator, default border-and-shadow): one element at the pinned
        // edge that only appears once the grid is scrolled away from the start. We only tint it to slate.
        // The empty filler cell after the last column must not take cell padding: 1.5rem there made every grid scroll sideways
        // by 24px that MUI X does not know about (no scroll shadow, a stray scrollbar).
        cellEmpty: { padding: 0 },
        // Totals row: MUI X colours footer cells primary; ours are the row's dark text.
        footerCell: { color: 'inherit', fontWeight: tv('font.weight.semibold') },
        // Number editors without the browser's spinner arrows; invalid edits get the error border.
        editInputCell: { font: tv('font.body'), '& input': { padding: `0 ${tv('space.150')}`, textAlign: 'inherit', MozAppearance: 'textfield', '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': { WebkitAppearance: 'none', margin: 0 } },
          '&.Mui-error': { boxShadow: `inset 0 0 0 ${tv('border.width.selected')} ${tv('color.border.danger.bold')}` } },
        // MUI X panels (Edit columns, Advanced filters): Lumber spacing for the column list.
        columnsManagementRow: { '& .lds-grid-cb': { margin: 0, gap: tv('space.100') } },
        // The last column's resize handle hung 5px past the content and made the grid scroll by that much.
        'columnHeader--last': { '& .MuiDataGrid-columnSeparator': { display: 'none' } },
        footerContainer: { borderTop: `1px solid ${tv('color.border.bold')}`, minHeight: 0 },
        overlay: { background: tv('elevation.surface') },
        detailPanel: { background: tv('color.background.neutral.subtle') },
        columnSeparator: { color: tv('color.border.bold') },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { margin: tv('space.400'), width: '100%', maxHeight: tv('size.modal.max-height'), borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.lg'), display: 'flex', flexDirection: 'column', overflow: 'hidden',
          '&[data-lds-size="sm"]': { maxWidth: tv('size.modal.small') }, '&[data-lds-size="md"]': { maxWidth: tv('size.modal.medium') }, '&[data-lds-size="lg"]': { maxWidth: tv('size.modal.large') }, '&[data-lds-size="xl"]': { maxWidth: tv('size.modal.xlarge') } },
      },
    },
    MuiBackdrop: { styleOverrides: { root: { '&:not(.MuiBackdrop-invisible)': { background: tv('color.blanket') } } } },
    MuiDrawer: { styleOverrides: { paper: { display: 'flex', flexDirection: 'column', maxWidth: '100%', boxShadow: tv('elevation.shadow.lg'), borderRadius: `${tv('radius.large')} 0 0 ${tv('radius.large')}`,
      // Three sizes as shares of the screen (product: 25% summaries, 50% employee detail, 75% editing).
      '&[data-lds-size="sm"]': { width: `max(${tv('size.panel.small')}, min(${tv('size.panel.small.min')}, 100%))` },
      '&[data-lds-size="md"]': { width: `max(${tv('size.panel.medium')}, min(${tv('size.panel.medium.min')}, 100%))` },
      '&[data-lds-size="lg"]': { width: tv('size.panel.large') } } } },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0, square: true },
      styleOverrides: { root: { background: 'transparent', '&::before': { display: 'none' }, '& + &': { borderTop: `1px solid ${tv('color.border')}` }, '&.Mui-disabled': { background: 'transparent' } } },
    },
    MuiAccordionSummary: { styleOverrides: {
      root: { minHeight: 0, padding: `${tv('space.175')} ${tv('space.200')}`, gap: tv('space.150'), font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'),
        background: tv('elevation.surface'), transition: `background ${tv('motion.duration.fast')}`,
        '&.Mui-expanded': { background: tv('color.background.neutral') }, '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.hovered') },
        '.lds-accordion[data-lds-header="plain"] &': { '&.Mui-expanded': { background: tv('elevation.surface') }, '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') } },
        '&.Mui-focusVisible, &[data-lds-state="focus"]': { background: 'transparent', outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` }, '&.Mui-disabled': { opacity: 1, color: tv('color.text.disabled') },
        '.lds-accordion[data-lds-appearance="cards"] &': { minHeight: tv('component.accordion.head.cards'), padding: `0 ${tv('space.250')}` } },
      content: { margin: 0, alignItems: 'center', gap: tv('space.150'), minWidth: 0 },
      expandIconWrapper: { color: tv('color.text.placeholder'), order: -1, '.lds-accordion[data-lds-chevron="end"] &': { order: 0 } } } },
    MuiAccordionDetails: { styleOverrides: { root: { padding: `${tv('space.050')} ${tv('space.200')} ${tv('space.200')}`, font: tv('font.body'), color: tv('color.text.subtle'), '.lds-accordion[data-lds-appearance="cards"] &': { padding: `${tv('space.200')} ${tv('space.250')} ${tv('space.250')}`, borderTop: `1px solid ${tv('color.border')}` } } } },

    /* ================= Molecules: feedback (MUI Alert = SectionMessage) ================= */
    MuiAlert: {
      styleOverrides: {
        root: { gap: tv('space.200'), padding: tv('space.200'), border: '1px solid', borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.xs'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), alignItems: 'flex-start',
          '&[data-lds-appearance="information"], &.MuiAlert-standard.MuiAlert-colorInfo:not([data-lds-appearance])': { background: tv('color.background.information'), borderColor: tv('color.border.information'), color: tv('color.text.information') },
          '&[data-lds-appearance="success"], &.MuiAlert-standard.MuiAlert-colorSuccess:not([data-lds-appearance])': { background: tv('color.background.success'), borderColor: tv('color.border.success'), color: tv('color.text.success') },
          '&[data-lds-appearance="warning"], &.MuiAlert-standard.MuiAlert-colorWarning:not([data-lds-appearance])': { background: tv('color.background.warning'), borderColor: tv('color.border.warning'), color: tv('color.text.warning') },
          '&[data-lds-appearance="error"], &.MuiAlert-standard.MuiAlert-colorError:not([data-lds-appearance])': { background: tv('color.background.danger'), borderColor: tv('color.border.danger'), color: tv('color.text.danger') },
          '&[data-lds-appearance="discovery"]': { background: tv('color.background.discovery'), borderColor: tv('color.border.discovery'), color: tv('color.text.discovery') },
          '&[data-lds-appearance="neutral"]': { background: tv('color.background.neutral.subtle'), borderColor: tv('color.border'), color: tv('color.text.subtle') } },
        icon: { margin: 0, padding: 0, opacity: 1, color: 'inherit', '[data-lds-appearance="warning"] &': { color: tv('color.icon.warning') }, '[data-lds-appearance="error"] &': { color: tv('color.icon.danger') }, '[data-lds-appearance="neutral"] &': { color: tv('color.icon.subtle') } },
        message: { padding: 0, flex: 1, minWidth: 0, fontWeight: tv('font.weight.medium'), lineHeight: tv('font.line-height.comfortable'), overflow: 'visible' },
        action: { margin: 0, padding: 0, alignSelf: 'flex-start' },
      },
    },
    MuiAlertTitle: { styleOverrides: { root: { margin: `0 0 ${tv('space.025')}`, font: 'inherit', fontWeight: tv('font.weight.semibold'), lineHeight: tv('font.line-height.comfortable'), letterSpacing: 'inherit' } } },

    /* ================= Molecules: date and time pickers (MUI X) ================= */
    MuiPickerPopper: { styleOverrides: { paper: { ...MENU_PAPER, border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.lg'), marginTop: `${tv('space.075')}` } } },
    MuiPickersLayout: { styleOverrides: { root: { ...FIELD_TEXT, fontWeight: tv('font.weight.regular') }, contentWrapper: { padding: `${tv('space.050')}` },
      // Range presets (Figma: Today, Yesterday, This week...). MUI renders them as chips in a list.
      shortcuts: { padding: `${tv('space.150')} ${tv('space.100')}`, borderRight: `1px solid ${tv('color.border')}`, minWidth: tv('component.picker.shortcuts'),
        '& .MuiListItem-root': { padding: `0 0 ${tv('space.025')}` },
        '& .MuiChip-root': { width: '100%', justifyContent: 'flex-start', height: 'auto', padding: `${tv('space.100')} ${tv('space.125')}`, border: 0, borderRadius: `${tv('radius.small-medium')}`, background: 'transparent', font: tv('font.body.medium'), color: tv('color.text'), '&:hover': { background: tv('color.background.neutral.subtle') } },
        '& .MuiChip-label': { padding: 0 } } } },
    MuiDateCalendar: { styleOverrides: { root: { width: tv('component.picker.width'), height: 'auto', maxHeight: 'none', padding: `${tv('space.100')} ${tv('space.100')} ${tv('space.150')}` } } },
    MuiPickersCalendarHeader: { styleOverrides: { root: { margin: `0 0 ${tv('space.100')}`, padding: `0 ${tv('space.050')} 0 ${tv('space.100')}`, minHeight: `${tv('size.control.xsmall')}`, maxHeight: 'none' },
      label: { font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
      switchViewButton: { color: tv('color.icon.subtle'), borderRadius: tv('radius.medium') } } },
    MuiPickersArrowSwitcher: { styleOverrides: { button: { width: `${tv('size.control.xsmall')}`, height: `${tv('size.control.xsmall')}`, color: tv('color.icon.subtle'), borderRadius: tv('radius.medium'), '&:hover': { background: tv('color.background.neutral') } } } },
    MuiDayCalendar: { styleOverrides: {
      weekDayLabel: { width: `${tv('size.control.compact')}`, height: `${tv('size.control.xsmall')}`, margin: `0 ${tv('space.0125')}`, font: tv('font.body.small'), color: tv('color.text.subtle') },
      slideTransition: { minHeight: `${tv('size.settings.nav')}` }, monthContainer: { position: 'relative' } } },
    MuiPickerDay: { styleOverrides: { root: {
      width: `${tv('size.control.compact')}`, height: `${tv('size.control.compact')}`, margin: `${tv('space.0125')}`, borderRadius: tv('radius.medium'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums',
      '&:hover': { background: tv('color.background.neutral') },
      '&.Mui-focusVisible': { background: tv('color.background.neutral'), outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
      '&.MuiPickerDay-today:not(.Mui-selected)': { border: 0, color: tv('color.text.brand'), fontWeight: tv('font.weight.semibold'), boxShadow: `inset 0 0 0 1px ${tv('color.border.brand.subtle')}` },
      '&.MuiPickerDay-dayOutsideMonth': { color: tv('color.icon.subtlest') },
      '&.Mui-selected, &.Mui-selected:focus': { background: tv('color.background.brand.bold'), color: tv('color.text.inverse'), fontWeight: tv('font.weight.semibold') },
      '&.Mui-selected:hover': { background: tv('color.background.brand.bold.hovered') },
      '&.Mui-disabled:not(.Mui-selected)': { color: tv('color.icon.disabled'), fontWeight: tv('font.weight.regular') },
    } } },
    MuiDateRangePickerDay: { styleOverrides: { root: { font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), fontVariantNumeric: 'tabular-nums',
      '&.MuiDateRangePickerDay-today:not(.MuiDateRangePickerDay-selected)': { color: tv('color.text.brand'), fontWeight: tv('font.weight.semibold') },
      '&.MuiDateRangePickerDay-dayOutsideMonth': { color: tv('color.icon.subtlest') } } } },
    MuiDigitalClock: { styleOverrides: { root: { width: tv('component.picker.clock'), maxHeight: `${tv('size.settings.label')}`, padding: `${tv('space.075')}` },
      list: { padding: 0 },
      item: { ...MENU_OPTION, margin: 0, justifyContent: 'flex-start', font: tv('font.body.medium'), fontVariantNumeric: 'tabular-nums',
        '&:hover': { background: tv('color.background.neutral.subtle') },
        '&.Mui-selected, &.Mui-selected:hover': { background: tv('color.background.brand.bold'), color: tv('color.text.inverse') } } } },

  },
};

/** The Lumber MUI theme. Pass overrides only for app-level concerns (never colours or sizes). */
export function createLumberTheme(extra: ThemeOptions = {}) {
  return createTheme(options, extra);
}
export const lumberTheme = createLumberTheme();
