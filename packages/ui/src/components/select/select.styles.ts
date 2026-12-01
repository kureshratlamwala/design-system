/** select: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, look, FIELD, MENU_PAPER, MENU_OPTION } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Lumber triggers (Select, pickers) use the field box look on a <button>.
    '.lds-fieldbox': { ...FIELD, width: '100%', cursor: 'pointer', appearance: 'none', margin: 0 },
    '.lds-fieldbox__value': { flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '.lds-fieldbox__value.is-placeholder': { color: tv('color.text.placeholder'), fontWeight: tv('font.weight.regular') },
    '.lds-fieldbox__icon': { display: 'inline-flex', flex: 'none', color: tv('color.text.placeholder'), transition: `transform ${tv('motion.duration.fast')}` },
    '.lds-fieldbox.is-open .lds-fieldbox__chev': { transform: 'rotate(180deg)' },
    '.lds-fieldbox:disabled .lds-fieldbox__value, .lds-fieldbox.is-disabled .lds-fieldbox__value': { color: tv('color.text.disabled') },
    '.lds-fieldbox__chips': { flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: `${tv('space.075')}`, overflow: 'hidden', padding: `${tv('space.050')} 0` },
    '.lds-opt__body': { flex: 1, minWidth: 0, display: 'flex', alignItems: 'baseline', gap: `${tv('space.100')}`, overflow: 'hidden' },
    '.lds-opt__label': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '.lds-opt__meta': { flex: 'none', font: tv('font.body'), fontSize: `${tv('font.size.sm')}`, color: tv('color.text.subtlest') },
    '.lds-opt__tick': { display: 'inline-flex', flex: 'none', color: tv('color.text.brand') },
    '.lds-opt__dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, borderRadius: '50%', flex: 'none' },
    '.lds-opt .lds-cbx': { flex: 'none', display: 'grid', placeItems: 'center', width: `${tv('space.200')}`, height: `${tv('space.200')}`, borderRadius: tv('radius.small'), border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), color: tv('color.icon.inverse') },
    '.lds-opt[aria-selected="true"] .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold'), color: tv('color.text.inverse') },
    '.lds-opt[aria-checked="true"] .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold'), color: tv('color.text.inverse') },
    // The tile's outline is the focus indicator; the inner control would draw a second ring.
    '.lds-tile .MuiButtonBase-root:has(input:focus-visible) .lds-cbx, .lds-tile .MuiButtonBase-root:has(input:focus-visible) .lds-rdo': { outline: 'none', boxShadow: 'none' },
  },
  components: {
    MuiAutocomplete: {
      defaultProps: { popupIcon: null },
      styleOverrides: {
        paper: { ...MENU_PAPER, marginTop: `${tv('space.075')}` },
        listbox: { padding: `${tv('space.075')}`, maxHeight: `${tv('size.settings.label')}`, '& .MuiAutocomplete-option': MENU_OPTION },
        groupLabel: { position: 'static', padding: `${tv('space.125')} ${tv('space.125')} ${tv('space.050')}`, font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), lineHeight: tv('font.line-height.snug'), color: tv('color.text.subtle'), background: 'transparent' },
        groupUl: { '& .MuiAutocomplete-option': { paddingLeft: `${tv('space.125')}` } },
        noOptions: { padding: `${tv('space.200')}`, textAlign: 'center', font: tv('font.body'), color: tv('color.text.subtlest') },
        loading: { padding: `${tv('space.200')}`, textAlign: 'center', font: tv('font.body'), color: tv('color.text.subtlest') },
        inputRoot: { '&.MuiOutlinedInput-root': { padding: `0 ${tv('space.150')}`, paddingRight: tv('component.select.end'), gap: `${tv('space.075')}`, flexWrap: 'wrap' },
          '&.MuiOutlinedInput-root .MuiAutocomplete-input': { padding: `${tv('space.100')} 0`, minWidth: `${tv('size.control.xlarge')}` } },
        endAdornment: { right: `${tv('space.100')}`, display: 'flex', alignItems: 'center' },
        clearIndicator: { padding: `${tv('space.050')}`, color: tv('color.text.placeholder'), borderRadius: '50%', visibility: 'visible' },
        tag: { margin: 0 },
      },
    },

  },
};
export default styles;
