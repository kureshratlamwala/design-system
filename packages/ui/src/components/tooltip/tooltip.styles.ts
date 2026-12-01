/** tooltip: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiTooltip: {
      defaultProps: { arrow: true, enterDelay: 200, placement: 'top' },
      styleOverrides: {
        tooltip: { background: tv('color.background.inverse'), color: tv('color.text.inverse'), font: tv('font.body.small'), letterSpacing: tv('font.letter-spacing'),
          lineHeight: tv('font.line-height.comfortable'), padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.medium'), boxShadow: tv('elevation.shadow.lg'), maxWidth: `${tv('size.tooltip.max')}` },
        arrow: { color: tv('color.background.inverse') },
        popper: { '& .lds-tt-title': { display: 'block', fontWeight: tv('font.weight.semibold'), color: tv('color.text.inverse') }, '& .lds-tt-title + .lds-tt-body': { display: 'block', marginTop: `${tv('space.050')}`, fontWeight: tv('font.weight.medium'), color: tv('color.text.disabled') } },
      },
    },
  },
};
export default styles;
