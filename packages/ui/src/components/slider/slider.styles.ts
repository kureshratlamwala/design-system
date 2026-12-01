/** slider: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Slider
    '.lds-slider__label': { display: 'flex', justifyContent: 'space-between', gap: tv('space.200'), width: '100%' },
    '.lds-slider__value': { font: tv('font.body.medium'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums' },
    '.lds-slider.MuiSlider-root': { height: `${tv('space.075')}`, padding: `${tv('space.150')} 0`, color: tv('color.background.brand.bold'),
      '& .MuiSlider-rail': { background: tv('color.background.neutral.hovered'), opacity: 1 }, '& .MuiSlider-track': { border: 0 },
      '& .MuiSlider-thumb': { width: `${tv('space.250')}`, height: `${tv('space.250')}`, background: tv('elevation.surface'), border: `${tv('border.width.selected')} solid ${tv('color.background.brand.bold')}`, boxShadow: tv('elevation.shadow.sm'),
        '&:hover, &.Mui-focusVisible': { boxShadow: `${tv('elevation.shadow.sm')}, ${tv('focus.ring')}` }, '&::before': { display: 'none' } },
      '& .MuiSlider-valueLabel': { background: tv('color.background.inverse.bold'), borderRadius: tv('radius.small-medium'), font: tv('font.body.small'), padding: `${tv('space.050')} ${tv('space.100')}` },
      '& .MuiSlider-mark': { width: `${tv('space.050')}`, height: `${tv('space.050')}`, borderRadius: '50%', background: tv('color.border.bold') }, '& .MuiSlider-markActive': { background: tv('elevation.surface') },
      '& .MuiSlider-markLabel': { font: tv('font.body.small'), color: tv('color.text.subtlest') },
      '&.Mui-disabled': { color: tv('color.border.bold'), '& .MuiSlider-thumb': { borderColor: tv('color.border.bold') } } },
  },
};
export default styles;
