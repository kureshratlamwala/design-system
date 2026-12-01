/** empty-state: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Empty state
    '.lds-empty': { display: 'flex', flexDirection: 'column', gap: tv('space.050'), padding: `${tv('space.400')} ${tv('space.300')}`, color: tv('color.text.subtlest'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      '&.is-center': { alignItems: 'center', textAlign: 'center' }, '&.is-start': { alignItems: 'flex-start' },
      '&.is-boxed': { padding: `${tv('space.700')} ${tv('space.300')}`, border: `${tv('border.width.medium')} dashed ${tv('color.border.bold')}`, borderRadius: tv('radius.large'), background: tv('elevation.surface') } },
    '.lds-empty__title': { font: tv('font.heading.small'), color: tv('color.text.subtle'), '.is-boxed &': { color: tv('color.text') } },
    '.lds-empty__desc': { maxWidth: `${tv('size.prose.narrow')}` },
    '.lds-empty__action': { display: 'flex', gap: tv('space.150'), marginTop: tv('space.150') },
    '.lds-empty__icon': { marginBottom: tv('space.150') },
  },
};
export default styles;
