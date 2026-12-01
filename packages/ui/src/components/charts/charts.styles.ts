/** charts: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    /* ---- Charts (MUI X Charts): Lumber grid lines, tooltip, legend, donut and gauge ---- */
    '.lds-chart': { margin: 0, minWidth: 0, position: 'relative', font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      '& .MuiChartsGrid-line': { stroke: tv('color.border.subtle'), strokeDasharray: 'none' }, '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': { stroke: tv('color.border') },
      '& .MuiChartsLegend-root': { gap: `${tv('space.100')} ${tv('space.250')}` }, '& .MuiChartsLegend-label': { font: tv('font.body.small'), color: tv('color.text.subtle') },
      '& .MuiChartsLegend-mark': { borderRadius: '50%' } },
    '.MuiChartsTooltip-paper': { borderRadius: tv('radius.medium'), boxShadow: tv('elevation.shadow.overlay'), border: `1px solid ${tv('color.border')}`, font: tv('font.body'),
      '& .MuiChartsTooltip-labelCell, & .MuiChartsTooltip-valueCell, & .MuiChartsTooltip-axisValueCell, & .MuiTypography-root': { font: tv('font.body.small'), color: tv('color.text.subtle') },
      '& .MuiChartsTooltip-valueCell': { color: tv('color.text'), fontWeight: tv('font.weight.semibold'), fontVariantNumeric: 'tabular-nums' } },
    '.lds-donut': { display: 'flex', alignItems: 'center', gap: tv('space.400'), flexWrap: 'wrap' },
    '.lds-donut__plot': { position: 'relative', flex: 'none' },
    '.lds-donut__center': { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', textAlign: 'center' },
    '.lds-donut__value': { font: tv('font.metric.large'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums' },
    '.lds-donut__label': { font: tv('font.body.small'), color: tv('color.text.subtlest') },
    '.lds-donut__legend': { display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr) auto auto', alignItems: 'center', columnGap: tv('space.150'), rowGap: tv('space.100'), margin: 0, padding: 0, listStyle: 'none', minWidth: tv('component.donut.legend'), flex: 1,
      '& li': { display: 'contents' } },
    '.lds-donut__dot': { width: `${tv('space.125')}`, height: `${tv('space.125')}`, borderRadius: '50%' },
    '.lds-donut__name': { color: tv('color.text.subtle'), minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '.lds-donut__num': { font: tv('font.body.medium'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums', textAlign: 'right' },
    '.lds-donut__pct': { font: tv('font.body.small'), color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums', textAlign: 'right', minWidth: `${tv('size.control')}` },
    '.lds-sparkline': { display: 'block', width: '100%', minWidth: `${tv('space.800')}` },
    '.lds-gauge': { display: 'flex', flexDirection: 'column', alignItems: 'center' },
    '.lds-gauge__label': { font: tv('font.body.small'), color: tv('color.text.subtlest'), marginTop: `calc(${tv('space.100')} * -1)` },
  },
};
export default styles;
