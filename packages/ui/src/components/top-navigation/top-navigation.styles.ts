/** top-navigation: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { hex, tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // ================= Organisms: shell and navigation (values: RECONCILIATION / product specs) =================
    // Top navigation: grey #5e5e5e bar, 4.5rem, white type; folds into a menu below the chosen breakpoint (container query)
    '.lds-topnav': { containerType: 'inline-size', containerName: 'lds-topnav', position: 'sticky', top: 0, zIndex: tv('layer.topbar'), display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: tv('space.200'),
      height: tv('size.topbar'), padding: `0 ${tv('space.400')}`, boxSizing: 'border-box', background: tv('color.background.topbar'), color: tv('color.text.inverse'), boxShadow: tv('elevation.shadow.md') },
    '.lds-topnav__left, .lds-topnav__right': { display: 'flex', alignItems: 'center', gap: tv('space.050'), minWidth: 0 },
    '.lds-topnav__logo': { display: 'flex', alignItems: 'center', marginRight: `${tv('space.600')}`, flex: 'none', '& img': { display: 'block', height: `${tv('size.control.xsmall')}`, width: 'auto' } },
    '.lds-topnav__nav': { display: 'flex', gap: tv('space.050') },
    '.lds-topnav__item, .lds-topnav__icon': { position: 'relative', display: 'flex', alignItems: 'center', gap: tv('space.100'), padding: `${tv('space.100')} ${tv('space.150')}`, border: 0, borderRadius: tv('radius.small-medium'), background: 'none',
      color: 'inherit', font: tv('font.heading.small'), letterSpacing: tv('font.letter-spacing'), cursor: 'pointer', whiteSpace: 'nowrap',
      '&:hover, &[aria-expanded="true"], &[data-lds-state="hover"]': { background: tv('color.interaction.inverse.hovered') },
      '&.is-active, &.is-active:hover': { background: tv('color.background.topbar.selected') },
      '&:focus-visible, &[data-lds-state="focus"]': { outline: `${tv('border.width.selected')} solid ${tv('color.text.inverse')}`, outlineOffset: `calc(${tv('space.025')} * -1)` } },
    '.lds-topnav__icon': { padding: `${tv('space.125')}` },
    '.lds-topnav__count': { position: 'absolute', top: `${tv('space.025')}`, right: 0, transform: 'scale(.85)' },
    '.lds-topnav__menu': { display: 'none' },
    '.lds-logo-text': { font: tv('font.heading.small'), letterSpacing: `${tv('font.letter-spacing.caps')}`, color: tv('color.text.inverse') },
    [`@container lds-topnav (width < ${hex('component.topnav.collapse.sm')})`]: { '.lds-topnav--collapse-sm .lds-topnav__nav': { display: 'none' }, '.lds-topnav--collapse-sm .lds-topnav__menu': { display: 'block' } },
    [`@container lds-topnav (width < ${hex('component.topnav.collapse.md')})`]: { '.lds-topnav--collapse-md .lds-topnav__nav': { display: 'none' }, '.lds-topnav--collapse-md .lds-topnav__menu': { display: 'block' }, '.lds-topnav__logo': { marginRight: tv('space.150') } },
    [`@container lds-topnav (width < ${hex('component.topnav.collapse.lg')})`]: { '.lds-topnav--collapse-lg .lds-topnav__nav': { display: 'none' }, '.lds-topnav--collapse-lg .lds-topnav__menu': { display: 'block' } },
  },
};
export default styles;
