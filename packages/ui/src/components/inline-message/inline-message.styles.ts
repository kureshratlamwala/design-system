/** inline-message: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Inline message: icon (+ short text) that opens the detail
    '.lds-inline-msg': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, padding: `${tv('space.025')} ${tv('space.050')}`, border: 0, borderRadius: tv('radius.small'), background: 'none', font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), cursor: 'pointer',
      '&[data-lds-appearance="information"]': { color: tv('color.text.information') }, '&[data-lds-appearance="warning"]': { color: tv('color.text.warning') },
      '&[data-lds-appearance="error"]': { color: tv('color.text.danger') }, '&[data-lds-appearance="success"]': { color: tv('color.text.success') },
      '&:hover span, &[data-lds-state="hover"] span': { textDecoration: 'underline' }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
    '.lds-inline-msg__pop': { maxWidth: `${tv('size.popover')}`, padding: `${tv('space.150')} ${tv('space.200')}`, font: tv('font.body'), color: tv('color.text.subtle') },
  },
};
export default styles;
