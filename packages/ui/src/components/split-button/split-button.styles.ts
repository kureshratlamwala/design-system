/** split-button: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiButtonGroup: {
      defaultProps: { disableRipple: true, disableElevation: true },
      styleOverrides: { root: { boxShadow: tv('elevation.shadow.xs'), borderRadius: tv('radius.medium'), '& .MuiButton-root': { boxShadow: 'none' } },
        grouped: { minWidth: 0 },
        firstButton: { borderTopRightRadius: 0, borderBottomRightRadius: 0, '&[data-lds-hierarchy="primary"]': { borderRightColor: tv('color.background.selected.hovered') } },
        lastButton: { borderTopLeftRadius: 0, borderBottomLeftRadius: 0, paddingInline: 0, width: tv('size.control'), marginLeft: '-1px', '&[data-lds-size="sm"]': { width: tv('size.control.compact') }, '&[data-lds-size="xs"]': { width: `${tv('size.control.xxsmall')}` } } },
    },

  },
};
export default styles;
