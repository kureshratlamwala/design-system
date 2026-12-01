/** divider: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiDivider: { styleOverrides: { root: { borderColor: tv('color.border') } } },
  },
};
export default styles;
