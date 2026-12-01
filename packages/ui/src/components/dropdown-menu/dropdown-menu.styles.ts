/** dropdown-menu: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, FIELD_TEXT, MENU_PAPER } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Select popup: a menu with a search row above an Autocomplete listbox rendered in place.
    '.lds-menu': { ...MENU_PAPER, zIndex: tv('layer.dropdown'), marginTop: `${tv('space.075')} !important` },
    '.lds-menu__search': { display: 'flex', alignItems: 'center', gap: `${tv('space.100')}`, padding: `${tv('space.125')} ${tv('space.150')}`, borderBottom: `1px solid ${tv('color.border')}`, color: tv('color.text.placeholder') },
    '.lds-menu__search .MuiInputBase-root': { flex: 1, ...FIELD_TEXT, fontWeight: tv('font.weight.regular') },
    '.lds-menu__search .MuiInputBase-input': { padding: 0, height: 'auto', '&::placeholder': { color: tv('color.text.placeholder'), opacity: 1 } },
    '.lds-menu.is-static .lds-menu__search': { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', padding: 0, border: 0 },
    '.lds-menu .MuiAutocomplete-popperDisablePortal': { position: 'relative !important' as 'relative', transform: 'none !important', width: '100% !important', inset: 'auto !important' },
    '.lds-menu .MuiAutocomplete-paper': { boxShadow: 'none', border: 0, borderRadius: 0, margin: 0 },
    // Menus (DropdownMenu, SplitButton)
    '.lds-menu-paper': { minWidth: `${tv('size.menu.min')}` },
    '.lds-menu-list': { padding: `${tv('space.075')}`, outline: 'none' },
    '.lds-menu-header': { display: 'flex', alignItems: 'center', gap: `${tv('space.150')}`, padding: `${tv('space.150')} ${tv('space.200')}`, borderBottom: `1px solid ${tv('color.border')}` },
    '.lds-menu-header__title': { font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.text') },
    '.lds-menu-header__sub': { font: tv('font.body'), color: tv('color.text.subtlest') },
    '.lds-status-btn__dot, .lds-menu__dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, borderRadius: '50%', flex: 'none' },
  },
  components: {
    MuiMenu: { styleOverrides: { paper: { ...MENU_PAPER, minWidth: `${tv('size.menu.min')}`, marginTop: `${tv('space.075')}` }, list: { padding: `${tv('space.075')}` } } },
    MuiMenuItem: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: {
        gap: `${tv('space.125')}`, minHeight: 'auto', padding: `${tv('space.125')} ${tv('space.150')}`, borderRadius: tv('radius.small-medium'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'),
        '&:hover, &.Mui-focusVisible, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') },
        '&.Mui-focusVisible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
        '& .lds-icon': { color: tv('color.text.placeholder') },
        '&.is-destructive, &.is-destructive .lds-icon': { color: tv('color.icon.danger') },
        '&.is-destructive:hover': { background: tv('color.background.danger.subtlest') },
        '&.Mui-disabled': { opacity: 1, color: tv('color.text.disabled') },
        '& .lds-menu__shortcut': { marginLeft: 'auto', paddingLeft: `${tv('space.200')}`, font: tv('font.body.small'), color: tv('color.text.subtlest') },
        '& .lds-menu__desc': { display: 'block', font: tv('font.body'), color: tv('color.text.subtlest') },
      } },
    },
  },
};
export default styles;
