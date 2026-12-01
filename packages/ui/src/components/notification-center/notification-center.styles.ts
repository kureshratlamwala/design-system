/** notification-center: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Notification center
    '.lds-ncenter-paper': { width: tv('component.notification-center.width'), maxWidth: `calc(100vw - ${tv('size.control.xsmall')})`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.lg'), border: `1px solid ${tv('color.border')}`, background: tv('elevation.surface'), overflow: 'hidden' },
    '.lds-ncenter': { display: 'flex', flexDirection: 'column', maxHeight: tv('component.notification-center.max-height'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle') },
    '.lds-ncenter__head': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `${tv('space.150')} ${tv('space.150')} ${tv('space.150')} ${tv('space.200')}`, borderBottom: `1px solid ${tv('color.border')}` },
    '.lds-ncenter__title': { margin: 0, font: tv('font.heading.small'), color: tv('color.text') },
    '.lds-ncenter__scroll': { overflowY: 'auto', minHeight: 0 },
    '.lds-ncenter__section + .lds-ncenter__section': { borderTop: `${tv('space.050')} solid ${tv('color.background.neutral')}` },
    '.lds-ncenter__shead': { margin: 0, '& button': { display: 'flex', alignItems: 'center', gap: tv('space.100'), width: '100%', padding: `${tv('space.125')} ${tv('space.200')}`, border: 0, background: 'none', cursor: 'pointer',
      font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), letterSpacing: `${tv('font.letter-spacing.caps-wide')}`, textTransform: 'uppercase', color: tv('color.text.subtlest'),
      '&:hover': { background: tv('color.background.neutral.subtle') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` } } },
    '.lds-ncenter__note': { display: 'flex', gap: tv('space.100'), alignItems: 'flex-start', margin: `0 ${tv('space.200')} ${tv('space.100')}`, padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.medium'),
      background: tv('color.background.neutral.subtle'), border: `1px solid ${tv('color.border')}`, font: tv('font.body.small'), color: tv('color.text.subtlest'), '& svg': { flex: 'none', marginTop: `${tv('space.0125')}` } },
    '.lds-ncenter__list': { margin: 0, padding: 0, listStyle: 'none' },
    '.lds-ncenter__foot': { display: 'flex', justifyContent: 'center', padding: `${tv('space.150')} ${tv('space.200')}`, borderTop: `1px solid ${tv('color.border')}`, background: tv('color.background.neutral.subtle') },
    '.lds-notice': { display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', gap: tv('space.150'), padding: `${tv('space.150')} ${tv('space.200')}`, borderTop: `1px solid ${tv('color.border.subtle')}`,
      '&.is-unread': { background: tv('color.background.brand.subtlest') } },
    '.lds-notice__body': { display: 'flex', flexDirection: 'column', gap: `${tv('space.050')}`, minWidth: 0 },
    '.lds-notice__top': { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: tv('space.150') },
    '.lds-notice__title': { font: tv('font.heading.xsmall'), color: tv('color.text') },
    '.lds-notice__time': { font: tv('font.body.small'), color: tv('color.text.subtlest'), whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
    '.lds-notice__desc': { color: tv('color.text.subtlest') },
    '.lds-notice__action': { display: 'flex', gap: tv('space.100'), marginTop: `${tv('space.050')}` },
    '.lds-task__note': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, font: tv('font.body.small'), color: tv('color.text.subtlest') },
  },
};
export default styles;
