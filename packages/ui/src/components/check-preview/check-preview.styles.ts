/** check-preview: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Check preview (DLT 159 stock; geometry is page pixels at 96 per inch, converted to rem)
    '.lds-check': { position: 'relative', overflow: 'hidden', border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.small'), background: tv('elevation.surface') },
    '.lds-zoom': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.025')}`, padding: `0 ${tv('space.025')}`, border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'), background: tv('elevation.surface'),
      font: tv('font.body.medium'), color: tv('color.text.subtle'), '& > span': { minWidth: `${tv('size.control.xlarge')}`, textAlign: 'center', fontVariantNumeric: 'tabular-nums' } },
  },
};
export default styles;
