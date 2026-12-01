/** filter-chip: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Filter chip menu: the same paper and options as Select; multiple choice adds Clear / Apply.
    '.lds-fmenu': { width: `${tv('size.settings.label')}`, display: 'flex', flexDirection: 'column' },
    '.lds-fmenu__search': { padding: `${tv('space.100')} ${tv('space.100')} 0` },
    '.lds-fmenu__list': { maxHeight: `${tv('size.settings.label')}`, overflowY: 'auto' },
    '.lds-fmenu__empty': { padding: `${tv('space.125')} ${tv('space.150')}`, font: tv('font.body'), color: tv('color.text.subtlest') },
    '.lds-fmenu__foot': { display: 'flex', justifyContent: 'space-between', gap: tv('space.100'), padding: `${tv('space.100')}`, borderTop: `1px solid ${tv('color.border')}` },
    // Filter chips (product: blue text, "Label: value", count, clear)
    '.lds-fchips': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flexWrap: 'wrap' },
    '.lds-fchip': { display: 'inline-flex', alignItems: 'center', height: tv('size.control.compact'), maxWidth: `${tv('size.popover')}`, border: '1px solid transparent', borderRadius: tv('radius.medium'),
      font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.brand'),
      '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') },
      '&.is-active': { background: tv('color.background.selected'), borderColor: tv('color.border.brand.subtle') },
      '&.is-active:hover, &.is-active[data-lds-state="hover"]': { background: tv('color.background.selected.hovered') },
      '&.is-disabled': { color: tv('color.text.disabled'), pointerEvents: 'none' } },
    '.lds-fchip__main': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, height: '100%', minWidth: 0, padding: `0 ${tv('space.150')}`, border: 0, background: 'none', font: 'inherit', color: 'inherit', cursor: 'pointer', borderRadius: 'inherit' },
    '.lds-fchip.is-active .lds-fchip__main': { paddingRight: `${tv('space.075')}` },
    '.lds-fchip__label': { fontWeight: tv('font.weight.semibold'), whiteSpace: 'nowrap' },
    '.lds-fchip__value': { fontWeight: tv('font.weight.medium'), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0, maxWidth: `${tv('size.menu.min')}` },
    '.lds-fchip__count': { display: 'inline-grid', placeItems: 'center', minWidth: `${tv('space.250')}`, height: `${tv('space.250')}`, padding: `0 ${tv('space.050')}`, marginLeft: `${tv('space.025')}`, borderRadius: tv('radius.small'), background: tv('color.background.brand.bold'), color: tv('color.text.inverse'), font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), fontVariantNumeric: 'tabular-nums' },
    '.lds-fchip__clear': { display: 'grid', placeItems: 'center', width: `${tv('space.250')}`, height: `${tv('space.250')}`, marginRight: `${tv('space.100')}`, padding: 0, border: 0, borderRadius: tv('radius.small'), background: 'none', color: 'inherit', cursor: 'pointer', '&:hover': { background: tv('color.background.selected.hovered') } },
    '.lds-fchip button:focus-visible, .lds-fchip[data-lds-state="focus"] .lds-fchip__main': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
    '.lds-fchips__reset': { padding: `0 ${tv('space.100')}`, border: 0, background: 'none', font: tv('font.body.medium'), color: tv('color.text.subtlest'), cursor: 'pointer', '&:hover': { textDecoration: 'underline', color: tv('color.text') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, borderRadius: tv('radius.small') } },
  },
};
export default styles;
