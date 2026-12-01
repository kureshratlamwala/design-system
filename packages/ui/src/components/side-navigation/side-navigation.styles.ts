/** side-navigation: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Side navigation: settings rail (neutral) and reports list (brand)
    '.lds-sidenav': { display: 'flex', flexDirection: 'column', gap: tv('space.200'), width: `var(--sidenav-w, ${tv('size.settings.nav')})`, boxSizing: 'border-box', font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      '&.is-bordered': { padding: `${tv('space.400')} ${tv('space.250')} 0`, borderRight: `1px solid ${tv('color.border.bold')}` } },
    '.lds-sidenav__section': { display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}`, padding: 0 },
    // Group headers are never smaller than the items: settings uses an item-sized parent row (0.875rem/600), reports a 1rem/600 group.
    '.lds-sidenav__title': { display: 'flex', alignItems: 'center', gap: tv('space.100'), width: '100%', boxSizing: 'border-box', padding: `${tv('space.100')} ${tv('space.150')}`, border: 0, background: 'none',
      font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), textAlign: 'left',
      '.lds-sidenav[data-lds-variant="brand"] &': { font: tv('font.heading.small'), padding: `${tv('space.125')} ${tv('space.150')}` },
      '&[aria-expanded]': { cursor: 'pointer', borderRadius: tv('radius.small-medium'), '&:hover': { background: tv('color.background.neutral.subtle') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      '& .lds-sidenav__chev': { marginLeft: 'auto', display: 'inline-flex', color: tv('color.icon.subtle'), transform: 'rotate(-90deg)', transition: `transform ${tv('motion.duration.fast')}` },
      '&[aria-expanded="true"] .lds-sidenav__chev': { transform: 'none' } },
    // Settings: children of a group sit 0.75rem in from the parent row.
    '.lds-sidenav[data-lds-variant="neutral"] .lds-sidenav__title[aria-expanded] + * .lds-sidenav__item': { paddingLeft: `${tv('space.300')}` },
    // Scoped under .lds-sidenav so it outranks MUI ListItemButton's own padding, centring and selected colour.
    '.lds-sidenav .lds-sidenav__item': { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', minHeight: 0, gap: `${tv('space.025')}`, padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.small-medium'), font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'),
      '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle'), color: tv('color.text') },
      '&.Mui-focusVisible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}`, background: 'transparent' },
      '&.Mui-selected, &.Mui-selected:hover': { background: tv('color.background.neutral'), color: tv('color.text') } },
    '.lds-sidenav[data-lds-variant="brand"] .lds-sidenav__item.Mui-selected, .lds-sidenav[data-lds-variant="brand"] .lds-sidenav__item.Mui-selected:hover': { background: tv('color.background.selected.hovered'), color: tv('color.text.selected'), fontWeight: tv('font.weight.medium'), boxShadow: `inset ${tv('border.width.indicator')} 0 0 ${tv('color.background.brand.bold')}`, borderRadius: `0 ${tv('radius.small-medium')} ${tv('radius.small-medium')} 0` },
    '.lds-sidenav__desc': { font: tv('font.body.small'), color: tv('color.text.subtle') },
    '.lds-sidenav__empty': { padding: `0 ${tv('space.150')}`, color: tv('color.text.disabled') },
  },
};
export default styles;
