/** pagination: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { hex, tv, S } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Pagination layout (MUI Pagination draws the page buttons)
    '.lds-pagination': { containerType: 'inline-size', containerName: 'lds-pagination' },
    '.lds-pagination__inner': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${tv('space.200')}`, flexWrap: 'wrap', padding: `${tv('space.150')} ${tv('space.200')}`, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest') },
    '.lds-pagination__info': { display: 'flex', alignItems: 'center', gap: `${tv('space.300')}`, fontVariantNumeric: 'tabular-nums' },
    '.lds-pagination__size': { display: 'flex', alignItems: 'center', gap: `${tv('space.100')}`, '& .lds-field': { width: `${tv('space.1000')}` } },
    '.lds-pagination__status': { display: 'none', padding: `0 ${tv('space.100')}`, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
    [`@container lds-pagination (width < ${hex('component.pagination.split')})`]: { '.lds-pagination .MuiPaginationItem-page, .lds-pagination .MuiPaginationItem-ellipsis': { display: 'none' }, '.lds-pagination__status': { display: 'inline' }, '.lds-pagination__size-text': { display: 'none' } },
    '.lds-pagination--minimal .lds-pagination__inner': { justifyContent: 'center' },
  },
  components: {
    MuiPagination: { styleOverrides: { ul: { gap: `${tv('space.025')}`, flexWrap: 'nowrap' } } },
    MuiPaginationItem: {
      styleOverrides: { root: {
        minWidth: tv('size.control.compact'), height: tv('size.control.compact'), margin: 0, padding: `0 ${tv('space.100')}`, borderRadius: tv('radius.medium'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums',
        [S.hover]: { background: tv('color.background.neutral') },
        '&.Mui-selected, &.Mui-selected:hover': { background: tv('color.background.neutral'), color: tv('color.text'), fontWeight: tv('font.weight.semibold') },
        '&.Mui-focusVisible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, background: 'transparent' },
        '&.Mui-disabled': { opacity: 1, color: tv('color.text.disabled') },
        '&.MuiPaginationItem-previousNext': { gap: `${tv('space.075')}`, color: tv('color.text.subtle'), fontWeight: tv('font.weight.semibold') },
      }, ellipsis: { height: 'auto', color: tv('color.text.subtlest') }, icon: { fontSize: 'inherit', margin: 0 } },
    },
  },
};
export default styles;
