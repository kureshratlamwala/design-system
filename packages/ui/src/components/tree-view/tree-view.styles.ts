/** tree-view: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Tree view (MUI X Rich Tree View)
    '.lds-tree': { font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      '& .MuiTreeItem-content': { gap: tv('space.100'), padding: `${tv('space.075')} ${tv('space.100')}`, borderRadius: tv('radius.small-medium'), color: tv('color.text.subtle'),
        '&:hover': { background: tv('color.background.neutral.subtle') }, '&.Mui-focused, &[data-focused]': { background: tv('color.background.neutral.subtle'), outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
        '&.Mui-selected, &[data-selected]': { background: tv('color.background.selected.hovered'), color: tv('color.text.selected'), fontWeight: tv('font.weight.medium') } },
      '& .MuiTreeItem-label, & .MuiTreeItem-labelInput': { font: 'inherit' }, '& .MuiTreeItem-iconContainer': { color: tv('color.icon.subtle') },
      '& .MuiTreeItem-checkbox': { padding: 0 } },
  },
};
export default styles;
