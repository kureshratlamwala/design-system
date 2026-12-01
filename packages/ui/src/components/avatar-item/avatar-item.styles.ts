/** avatar-item: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    '.lds-avatar-item': { display: 'inline-flex', alignItems: 'center', gap: tv('space.150'), minWidth: 0, maxWidth: '100%', font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), '&[data-lds-size="sm"]': { gap: tv('space.100') } },
    '.lds-avatar-item__text': { display: 'flex', flexDirection: 'column', minWidth: 0 },
    '.lds-avatar-item__primary': { display: 'inline-flex', alignItems: 'center', gap: tv('space.050'), minWidth: 0, fontWeight: tv('font.weight.medium'), color: tv('color.text'), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
    'button.lds-avatar-item__primary': { padding: 0, border: 0, background: 'none', font: 'inherit', fontWeight: tv('font.weight.semibold'), color: tv('color.link'), cursor: 'pointer', textAlign: 'left', '&:hover, &[data-lds-state="hover"]': { textDecoration: 'underline', color: tv('color.link.pressed') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, borderRadius: tv('radius.xsmall') } },
    '.lds-avatar-item__secondary': { font: tv('font.body.small'), color: tv('color.text.subtlest'), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  },
};
export default styles;
