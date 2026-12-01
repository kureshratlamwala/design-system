/** progress: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiLinearProgress: {
      styleOverrides: { root: { height: `${tv('space.100')}`, borderRadius: tv('radius.full'), background: tv('color.background.neutral') },
        bar: { borderRadius: tv('radius.full'), background: `var(--lds-progress-tone, ${tv('color.background.brand.bold')})` } },
    },
  },
};
export default styles;
