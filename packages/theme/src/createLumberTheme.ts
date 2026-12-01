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
import { createTheme, ThemeOptions } from '@mui/material/styles';
import type {} from '@mui/x-date-pickers/themeAugmentation';
import type {} from '@mui/x-date-pickers-pro/themeAugmentation';
import type {} from '@mui/x-data-grid-premium/themeAugmentation';
import { LDS_CBX, hex, tv, focusOutline, shadowXs, shadowScale, SANS, S, look, BTN, bc, cat, BADGE_COLORS, buttonSizes, FIELD_TEXT, FIELD, FIELD_MSG, FIELD_LABEL, MENU_PAPER, MENU_OPTION, tokens, ramp } from './lib';
import { COMPONENT_STYLES } from './components.generated';
export { tv, S } from './lib';

/** Base document rules that belong to no component. */
const BASE_GLOBAL = {
      body: { fontFamily: SANS, letterSpacing: '-0.02em', WebkitFontSmoothing: 'antialiased', color: hex('color.text') },
      // The visually hidden native input of checkbox, radio and switch: the visible box or track shows focus instead.
      '.PrivateSwitchBase-input:focus-visible': { outline: 'none' },
      '.lds-tag__label': { color: tv('color.text.subtlest'), fontWeight: tv('font.weight.regular') },
      '.lds-tag__text': { overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 },
      '.lds-tag__dot': { width: `${tv('space.075')}`, height: `${tv('space.075')}`, borderRadius: '50%', flex: 'none' },
      '.lds-tag__count': { display: 'inline-grid', placeItems: 'center', minWidth: `${tv('space.225')}`, height: `${tv('space.225')}`, padding: `0 ${tv('space.050')}`, borderRadius: tv('radius.small'), background: tv('color.background.neutral'), font: tv('font.body.small'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
      '.lds-tag__remove': { display: 'grid', placeItems: 'center', width: `${tv('space.250')}`, height: `${tv('space.250')}`, flex: 'none', padding: 0, border: 0, borderRadius: tv('radius.small'), background: 'none', color: tv('color.icon.subtlest'), cursor: 'pointer', '&:hover': { background: tv('color.background.neutral'), color: tv('color.text') }, '&:focus-visible': { outline: 'none' } },
      '.lds-tags__clear': { padding: `0 ${tv('space.050')}`, border: 0, background: 'none', font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.link'), cursor: 'pointer', whiteSpace: 'nowrap', '&:hover': { color: tv('color.link.pressed'), textDecoration: 'underline' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, borderRadius: tv('radius.small') } },
      '.lds-visually-hidden': { position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 },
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
      '.lds-metric__label': { display: 'flex', alignItems: 'center', gap: `${tv('space.075')}`, font: tv('font.body.large'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle') },
      '.lds-metric__info': { display: 'inline-flex', color: tv('color.icon.subtle'), borderRadius: '50%', cursor: 'help', '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      '.lds-metric__value': { maxWidth: '100%', overflowWrap: 'anywhere', font: tv('font.metric.large'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums' },
      '.lds-metric__row': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flexWrap: 'wrap' },
      '.lds-metric__note': { font: tv('font.body'), color: tv('color.text.subtlest') },
      '.lds-metric__chips': { display: 'flex', gap: tv('space.100'), overflowX: 'auto', scrollbarWidth: 'none', maxWidth: '100%' },
      '.lds-metric__footer': { alignSelf: 'stretch', display: 'flex', justifyContent: 'flex-end', marginTop: tv('space.100'), paddingTop: tv('space.150'), borderTop: `1px solid ${tv('color.border')}` },
};

// Every component folder contributes a <name>.styles.ts; they merge here in a stable order.
const GLOBAL = Object.assign({}, BASE_GLOBAL, ...COMPONENT_STYLES.map(s => s.global ?? {}));
const COMPONENTS = Object.assign({}, ...COMPONENT_STYLES.map(s => s.components ?? {})) as ThemeOptions['components'];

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
    MuiCssBaseline: { styleOverrides: GLOBAL as never },
    ...COMPONENTS,
  },
};

/** The Lumber MUI theme. Pass overrides only for app-level concerns (never colours or sizes). */
export function createLumberTheme(extra: ThemeOptions = {}) {
  return createTheme(options, extra);
}
export const lumberTheme = createLumberTheme();
