/** segmented-progress: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Segmented progress bar (hours breakdown)
    '.lds-segbar': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), minWidth: 0 },
    '.lds-segbar__track': { display: 'flex', gap: `${tv('space.025')}`, height: `${tv('space.100')}`, borderRadius: `${tv('radius.small')}`, overflow: 'hidden', background: tv('color.background.neutral') },
    '.lds-segbar__seg, .lds-segbar__dot': { background: tv('color.chart.1'), '&[data-lds-color="orange"]': { background: tv('color.chart.6') }, '&[data-lds-color="purple"]': { background: tv('color.chart.2') },
      '&[data-lds-color="teal"]': { background: tv('color.chart.5') }, '&[data-lds-color="pink"]': { background: tv('color.chart.4') }, '&[data-lds-color="gray"]': { background: tv('color.icon.subtlest') } },
    '.lds-segbar__seg': { height: '100%', minWidth: `${tv('space.050')}` },
    '.lds-segbar__legend': { display: 'flex', flexWrap: 'wrap', gap: `${tv('space.100')} ${tv('space.250')}`, margin: 0, padding: 0, listStyle: 'none', font: tv('font.body.small'), letterSpacing: tv('font.letter-spacing'),
      '& li': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.075')}` } },
    '.lds-segbar__dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, borderRadius: '50%', flex: 'none' },
    '.lds-segbar__label': { color: tv('color.text.subtle') },
    '.lds-segbar__pct': { color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums' },
    '.lds-segbar__value': { color: tv('color.text'), fontWeight: tv('font.weight.semibold'), fontVariantNumeric: 'tabular-nums' },
  },
};
export default styles;
