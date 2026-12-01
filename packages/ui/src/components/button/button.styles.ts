/** button: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, focusOutline, S, BTN, buttonSizes } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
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

  },
};
export default styles;
