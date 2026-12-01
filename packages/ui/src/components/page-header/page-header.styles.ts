/** page-header: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Page header
    '.lds-page-header': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), '&.is-divider': { paddingBottom: tv('space.300'), borderBottom: `1px solid ${tv('color.border')}` } },
    '.lds-page-header__row': { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: tv('space.200'), flexWrap: 'wrap' },
    '.lds-page-header__titles': { minWidth: 0, display: 'flex', alignItems: 'flex-start', gap: tv('space.150') },
    '.lds-page-header__title-row': { display: 'flex', alignItems: 'center', gap: tv('space.150'), flexWrap: 'wrap' },
    '.lds-page-header__title': { margin: 0, font: tv('font.heading.large'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), '.lds-page-header[data-lds-size="large"] &': { font: tv('font.heading.xlarge') } },
    '.lds-page-header__desc': { margin: `${tv('space.075')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest'), maxWidth: `${tv('size.prose')}` },
    '.lds-page-header__actions': { display: 'flex', gap: tv('space.150'), alignItems: 'center', flexWrap: 'wrap' },
  },
};
export default styles;
