/** status-menu-button: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Status menu button (status dot pill with chevron)
    '.lds-status-btn': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.075')}`, height: `${tv('size.control.xxsmall')}`, padding: `0 ${tv('space.100')} 0 ${tv('space.125')}`, border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.full'), background: tv('elevation.surface'),
      boxShadow: tv('elevation.shadow.xs'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'), cursor: 'pointer', whiteSpace: 'nowrap',
      '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
      '&:disabled': { color: tv('color.text.disabled'), cursor: 'not-allowed', boxShadow: 'none' }, '&[aria-expanded="true"] .lds-status-btn__chev': { transform: 'rotate(180deg)' } },
    '.lds-status-btn__chev': { display: 'inline-flex', color: tv('color.icon.subtle'), transition: `transform ${tv('motion.duration.fast')}` },
  },
};
export default styles;
