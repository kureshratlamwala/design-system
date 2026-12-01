/** skeleton: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiSkeleton: {
      defaultProps: { animation: 'wave' },
      styleOverrides: { root: { background: tv('color.background.neutral'), transform: 'none',
        '&::after': { background: `linear-gradient(90deg, transparent, ${tv('color.background.neutral.subtle')}, transparent)` } },
        text: { borderRadius: tv('radius.small-medium') }, rounded: { borderRadius: tv('radius.medium') } },
    },
  },
};
export default styles;
