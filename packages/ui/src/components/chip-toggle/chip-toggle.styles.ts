/** chip-toggle: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Chip toggle group (HOL .hc-chipbtn): 2.5rem chips; on = brand border and tint, #0040c1 text (AA).
    '.lds-chiptoggle.MuiToggleButtonGroup-root': { display: 'flex', flexWrap: 'wrap', gap: tv('space.100'), height: 'auto', padding: 0, background: 'none', border: 0, boxShadow: 'none', borderRadius: 0 },
    '.lds-chiptoggle .lds-chiptoggle__chip.MuiToggleButton-root': { height: tv('size.control'), minWidth: tv('component.chip-toggle.min'), padding: `0 ${tv('space.200')}`, margin: 0, border: `1px solid ${tv('color.border.bold')}`, borderRadius: `${tv('radius.medium')} !important`,
      background: tv('elevation.surface'), boxShadow: tv('elevation.shadow.xs'), font: tv('font.heading.xsmall'), color: tv('color.text.subtle'),
      '&:hover': { background: tv('color.background.neutral.subtle') }, '&.Mui-focusVisible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
      '&.Mui-selected, &.Mui-selected:hover': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest'), color: tv('color.text.information') },
      '&.Mui-disabled': { background: tv('color.background.neutral.subtle'), color: tv('color.text.disabled'), boxShadow: 'none' } },
  },
};
export default styles;
