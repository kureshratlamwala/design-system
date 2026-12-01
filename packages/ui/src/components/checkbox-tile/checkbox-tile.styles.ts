/** checkbox-tile: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Checkbox tile (selectable card: product option tiles)
    '.lds-tile': { display: 'flex', alignItems: 'flex-start', gap: tv('space.150'), width: '100%', boxSizing: 'border-box', padding: tv('space.200'), border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.large'), background: tv('elevation.surface'),
      font: tv('font.body'), color: tv('color.text.subtle'), textAlign: 'left', cursor: 'pointer', transition: `border-color ${tv('motion.duration.fast')}, background ${tv('motion.duration.fast')}`,
      '&:hover, &[data-lds-state="hover"]': { borderColor: tv('color.border.input.hovered') },
      '&.is-checked': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest'), boxShadow: `inset 0 0 0 1px ${tv('color.border.selected')}` },
      '&:has(input:focus-visible), &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
      '&.is-disabled': { cursor: 'not-allowed', background: tv('color.background.neutral.subtle'), color: tv('color.text.disabled') } },
    '.lds-tile__body': { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}` },
    '.lds-tile__title': { font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.text') },
    '.lds-tile__desc': { color: tv('color.text.subtlest') },
    '.lds-tile .MuiCheckbox-root, .lds-tile .MuiRadio-root': { padding: 0, marginTop: `${tv('space.025')}` },
  },
};
export default styles;
