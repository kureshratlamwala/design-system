/** card: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Card
    '.lds-card': { minWidth: 0, background: tv('elevation.surface'), border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.raised'), overflow: 'hidden', font: tv('font.body'), color: tv('color.text.subtle'), textAlign: 'left',
      '&.is-interactive': { display: 'block', width: '100%', padding: 0, cursor: 'pointer', transition: `border-color ${tv('motion.duration.fast')}`, '&:hover, &[data-lds-state="hover"]': { borderColor: tv('color.border.selected') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } } },
    '.lds-card__head': { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: tv('space.200'), padding: `${tv('space.250')} ${tv('space.300')} 0`,
      '&.is-tinted': { padding: `${tv('space.1875')} ${tv('space.250')}`, background: tv('color.background.neutral.subtle'), borderBottom: `1px solid ${tv('color.border')}` } },
    '.lds-card__titles': { minWidth: 0 },
    '.lds-card__title': { margin: 0, font: tv('font.heading.small'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
    '.lds-card__subtitle': { margin: `${tv('space.050')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest') },
    '.lds-card__actions': { display: 'flex', gap: tv('space.100'), flex: 'none' },
    '.lds-card__body': { '&[data-lds-padding="lg"]': { padding: `${tv('space.250')} ${tv('space.300')} ${tv('space.300')}` }, '&[data-lds-padding="md"]': { padding: tv('space.200') }, '&[data-lds-padding="none"]': { padding: 0 } },
    '.lds-card__head:not(.is-tinted) + .lds-card__body[data-lds-padding="none"]': { marginTop: tv('space.200') },
    '.lds-card__foot': { display: 'flex', justifyContent: 'flex-end', gap: tv('space.150'), padding: `${tv('space.150')} ${tv('space.300')}`, borderTop: `1px solid ${tv('color.border')}` },
  },
};
export default styles;
