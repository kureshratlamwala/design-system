/** change-summary: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Change summary (old → new)
    '.lds-change': { display: 'flex', flexDirection: 'column', gap: tv('space.100'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      '&[data-lds-variant="box"]': { padding: `${tv('space.150')} ${tv('space.200')}`, border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), background: tv('color.background.neutral.subtle') },
      '&[data-lds-variant="inline"]': { gap: `${tv('space.025')}` } },
    '.lds-change__line': { display: 'flex', alignItems: 'baseline', gap: tv('space.100'), flexWrap: 'wrap', minWidth: 0 },
    '.lds-change__old': { color: tv('color.text.subtlest'), textDecoration: 'line-through' },
    '.lds-change__old-note': { color: tv('color.text.danger'), fontWeight: tv('font.weight.medium') },
    '.lds-change__arrow': { display: 'inline-flex', color: tv('color.icon.subtlest'), alignSelf: 'center' },
    '.lds-change__new': { color: tv('color.text.selected'), fontWeight: tv('font.weight.semibold') },
    '.lds-change__new-note': { color: tv('color.text.subtlest') },
  },
};
export default styles;
