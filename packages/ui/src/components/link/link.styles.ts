/** link: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, focusOutline } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    /* ---------------- Link ---------------- */
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: { root: { color: tv('color.link'), fontWeight: tv('font.weight.medium'), letterSpacing: tv('font.letter-spacing'), cursor: 'pointer',
        '&:hover, &[data-lds-state="hover"]': { color: tv('color.link.pressed'), textDecoration: 'underline' }, '&.Mui-focusVisible, &:focus-visible, &[data-lds-state="focus"]': { ...focusOutline, borderRadius: tv('radius.xsmall') } } },
    },

  },
};
export default styles;
