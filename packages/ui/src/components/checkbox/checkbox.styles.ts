/** checkbox: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { LDS_CBX, tv, focusOutline, S } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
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
    MuiFormControlLabel: {
      styleOverrides: {
        root: { marginLeft: 0, marginRight: 0, gap: `${tv('space.125')}`, alignItems: 'flex-start',
          '& .MuiCheckbox-root, & .MuiRadio-root': { marginTop: `${tv('space.025')}` } },
        label: { font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'),
          '&.Mui-disabled': { color: tv('color.text.disabled') } },
      },
    },

  },
};
export default styles;
