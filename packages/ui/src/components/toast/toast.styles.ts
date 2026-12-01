/** toast: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Toasts: tinted surface; title, text, icon and action share the semantic colour
    '.lds-toasts': { position: 'fixed', top: `calc(${tv('size.topbar')} + ${tv('space.200')})`, right: tv('space.400'), zIndex: tv('layer.toast'), display: 'flex', flexDirection: 'column', gap: tv('space.150'), width: `min(${tv('size.toast')}, calc(100vw - 2 * ${tv('space.200')}))`, pointerEvents: 'none' },
    '.lds-toast': { pointerEvents: 'auto', position: 'relative', display: 'flex', gap: tv('space.200'), alignItems: 'flex-start', width: '100%', boxSizing: 'border-box', padding: tv('space.200'), border: '1px solid', borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.lg'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      animation: `lds-toast-in ${tv('motion.duration.medium')} ${tv('motion.easing.standard')}`, '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      '&[data-lds-appearance="success"]': { background: tv('color.background.success.subtlest'), borderColor: tv('color.border.success.bold'), color: tv('color.text.success') },
      '&[data-lds-appearance="error"]': { background: tv('color.background.danger.subtlest'), borderColor: tv('color.border.danger.bold'), color: tv('color.text.danger') },
      '&[data-lds-appearance="warning"]': { background: tv('color.background.warning'), borderColor: tv('color.border.warning'), color: tv('color.text.warning') },
      '&[data-lds-appearance="information"], &[data-lds-appearance="loading"]': { background: tv('color.background.information'), borderColor: tv('color.border.information.bold'), color: tv('color.text.information') } },
    '@keyframes lds-toast-in': { from: { opacity: 0, transform: `translateX(${tv('space.300')})` }, to: { opacity: 1, transform: 'none' } },
    '.lds-toast__body': { flex: 1, minWidth: 0, paddingRight: tv('space.300') },
    '.lds-toast__title': { fontWeight: tv('font.weight.semibold'), lineHeight: tv('font.line-height.compact') },
    '.lds-toast__desc': { fontWeight: tv('font.weight.medium'), marginTop: tv('space.050'), lineHeight: tv('font.line-height.comfortable') },
    '.lds-toast__actions': { display: 'flex', gap: tv('space.150'), marginTop: tv('space.150') },
    '.lds-toast__action': { padding: 0, border: 0, background: 'none', font: 'inherit', fontWeight: tv('font.weight.semibold'), color: 'inherit', cursor: 'pointer', '&:hover': { textDecoration: 'underline' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, borderRadius: tv('radius.small') } },
    '.lds-toast__close': { position: 'absolute', top: `${tv('space.0875')}`, right: `${tv('space.0875')}`, display: 'grid', padding: `${tv('space.100')}`, border: 0, borderRadius: tv('radius.medium'), background: 'none', color: 'inherit', cursor: 'pointer', '&:hover': { background: tv('color.background.neutral.subtle') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
  },
};
export default styles;
