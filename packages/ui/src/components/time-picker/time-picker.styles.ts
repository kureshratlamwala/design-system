/** time-picker: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, MENU_OPTION } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiDigitalClock: { styleOverrides: { root: { width: tv('component.picker.clock'), maxHeight: `${tv('size.settings.label')}`, padding: `${tv('space.075')}` },
      list: { padding: 0 },
      item: { ...MENU_OPTION, margin: 0, justifyContent: 'flex-start', font: tv('font.body.medium'), fontVariantNumeric: 'tabular-nums',
        '&:hover': { background: tv('color.background.neutral.subtle') },
        '&.Mui-selected, &.Mui-selected:hover': { background: tv('color.background.brand.bold'), color: tv('color.text.inverse') } } } },

  },
};
export default styles;
