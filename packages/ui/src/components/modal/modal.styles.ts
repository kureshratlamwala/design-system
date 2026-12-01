/** modal: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Modal and side panel parts (MUI Dialog / Drawer do the overlay, focus trap and scroll lock)
    '.lds-modal__head': { display: 'flex', alignItems: 'center', gap: tv('space.200'), minHeight: `${tv('space.800')}`, padding: `${tv('space.200')} ${tv('space.200')} ${tv('space.200')} ${tv('space.300')}`, borderBottom: `1px solid ${tv('color.border')}` },
    '.lds-modal__titles': { flex: 1, minWidth: 0 },
    '.lds-modal__title': { margin: 0, font: tv('font.heading.modal'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
    '.lds-modal__desc': { margin: `${tv('space.050')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest') },
    '.lds-modal__close': { alignSelf: 'flex-start' },
    '.lds-modal__body': { containerType: 'inline-size', padding: tv('space.300'), overflow: 'auto', flex: 1, minHeight: 0, font: tv('font.body'), color: tv('color.text.subtle') },
    '.lds-modal__foot': { display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: tv('space.150'), padding: `${tv('space.200')} ${tv('space.300')}`, borderTop: `1px solid ${tv('color.border')}`, '&.is-split': { justifyContent: 'space-between' } },
  },
  components: {
    MuiDialog: {
      styleOverrides: {
        paper: { margin: tv('space.400'), width: '100%', maxHeight: tv('size.modal.max-height'), borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.lg'), display: 'flex', flexDirection: 'column', overflow: 'hidden',
          '&[data-lds-size="sm"]': { maxWidth: tv('size.modal.small') }, '&[data-lds-size="md"]': { maxWidth: tv('size.modal.medium') }, '&[data-lds-size="lg"]': { maxWidth: tv('size.modal.large') }, '&[data-lds-size="xl"]': { maxWidth: tv('size.modal.xlarge') } },
      },
    },
  },
};
export default styles;
