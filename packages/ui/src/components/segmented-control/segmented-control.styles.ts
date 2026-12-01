/** segmented-control: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, S } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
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
  },
};
export default styles;
