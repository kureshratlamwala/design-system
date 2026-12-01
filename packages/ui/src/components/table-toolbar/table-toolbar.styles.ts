/** table-toolbar: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Table toolbar and bulk action bar (inside the table card)
    '.lds-tbar': { display: 'flex', alignItems: 'center', gap: tv('space.150'), minHeight: tv('component.toolbar.min'), padding: tv('space.150'), boxSizing: 'border-box', borderBottom: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), '& .lds-field': { width: `var(--tbar-search-w, ${tv('size.popover')})`, flex: 'none' } },
    '.lds-tbar__start, .lds-tbar__end': { display: 'flex', alignItems: 'center', gap: tv('space.100'), minWidth: 0 },
    '.lds-tbar__end': { marginLeft: 'auto' },
    '.lds-tbar__title': { font: tv('font.heading.small'), color: tv('color.text'), whiteSpace: 'nowrap' },
    '.lds-bulkbar': { display: 'flex', alignItems: 'center', gap: tv('space.150'), width: '100%', font: tv('font.body.medium'), color: tv('color.text.selected'),
      '.lds-tbar.is-bulk &': {}, '&.is-floating': { position: 'fixed', left: '50%', bottom: tv('space.400'), transform: 'translateX(-50%)', width: 'auto', zIndex: tv('layer.toast'), padding: `${tv('space.100')} ${tv('space.100')} ${tv('space.100')} ${tv('space.200')}`,
        borderRadius: tv('radius.large'), background: tv('color.background.inverse'), color: tv('color.text.inverse'), boxShadow: tv('elevation.shadow.lg') } },
    '.lds-tbar.is-bulk': { background: tv('color.background.brand.subtlest') },
    '.lds-bulkbar.is-floating .MuiButton-root[data-lds-hierarchy="tertiary-gray"]': { color: tv('color.text.inverse'), '&:hover': { background: tv('color.interaction.inverse.hovered') } },
    '.lds-bulkbar__count': { fontWeight: tv('font.weight.semibold'), whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
    '.lds-bulkbar__actions': { display: 'flex', alignItems: 'center', gap: tv('space.100'), marginLeft: 'auto' },
  },
};
export default styles;
