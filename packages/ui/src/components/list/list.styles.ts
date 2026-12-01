/** list: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // List
    '.lds-list': { padding: 0, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      '&[data-lds-appearance="boxed"]': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), overflow: 'hidden', background: tv('elevation.surface') } },
    '.lds-list[data-lds-appearance="boxed"] > .lds-list__row + .lds-list__row': { borderTop: `1px solid ${tv('color.border')}` },
    '.lds-list .lds-list__btn': { display: 'flex', alignItems: 'center', gap: tv('space.150'), width: '100%', minHeight: `${tv('size.row')}`, padding: `${tv('space.100')} ${tv('space.200')}`, boxSizing: 'border-box',
      '.lds-list[data-lds-size="sm"] &': { minHeight: `${tv('size.control')}`, padding: `${tv('space.075')} ${tv('space.150')}` },
      '&.MuiListItemButton-root:hover': { background: tv('color.background.neutral.subtle') }, '&.MuiListItemButton-root.Mui-focusVisible': { background: tv('color.background.neutral.subtle'), outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
      '&.is-selected, &.is-selected:hover': { background: tv('color.background.brand.subtlest') },
      '& .lds-cbx': { flex: 'none', display: 'grid', placeItems: 'center', width: `${tv('space.200')}`, height: `${tv('space.200')}`, borderRadius: tv('radius.small'), border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), color: tv('color.icon.inverse') },
      '&.is-selected .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold') } },
    '.lds-list .lds-list__row:has(.lds-list__actions) .lds-list__btn': { paddingRight: `${tv('space.1000')}` },
    '.lds-list__icon': { display: 'grid', placeItems: 'center', width: `${tv('size.control.xsmall')}`, height: `${tv('size.control.xsmall')}`, flex: 'none', borderRadius: tv('radius.medium'), background: tv('color.background.neutral'), color: tv('color.icon.subtle') },
    '.lds-list__text': { display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}`, minWidth: 0, flex: 1 },
    '.lds-list__primary': { font: tv('font.body.medium'), color: tv('color.text'), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '.lds-list__secondary': { font: tv('font.body.small'), color: tv('color.text.subtlest'), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '.lds-list__meta': { flex: 'none', font: tv('font.body.medium'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
    '.lds-list__actions': { display: 'inline-flex', gap: `${tv('space.050')}` },
    '.lds-list.is-empty': { padding: tv('space.300') },
  },
};
export default styles;
