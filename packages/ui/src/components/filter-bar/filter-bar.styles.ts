/** filter-bar: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Filter bar
    // Filters toggle with applied filters (product RUN .fbtn): blue border; #0040c1 text keeps AA (the prototype's #2970ff is the open brand-blue question).
    '.lds-filterbar .lds-btn.lds-filterbar__toggle.is-applied[data-lds-hierarchy]': { borderColor: tv('color.border.selected'), color: tv('color.text.information'), '& .lds-icon': { color: tv('color.icon.brand') } },
    '.lds-filterbar': { display: 'flex', alignItems: 'center', gap: tv('space.150'), flexWrap: 'wrap', minWidth: 0, '& .lds-field': { width: `var(--filter-search-w, ${tv('size.popover')})`, flex: 'none' } },
    '.lds-filterbar__chips': { flex: 1, minWidth: 0 },
    '.lds-filterbar__end': { display: 'flex', alignItems: 'center', gap: tv('space.100'), marginLeft: 'auto' },
  },
};
export default styles;
