/** metric-card: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Metric card
    '.lds-metrics': { display: 'grid', gap: tv('space.200'), gridTemplateColumns: `repeat(auto-fit, minmax(var(--metric-min, ${tv('component.metric.min')}), 1fr))` },
    '.lds-metric': { position: 'relative', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: tv('space.100'), padding: tv('space.300'), boxSizing: 'border-box', width: '100%', textAlign: 'left',
      background: tv('elevation.surface.raised'), border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.xs'), font: tv('font.body'), color: tv('color.text'),
      '&.is-interactive': { cursor: 'pointer', transition: `border-color ${tv('motion.duration.fast')}`, '&:hover, &[data-lds-state="hover"]': { borderColor: tv('color.border.selected') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
      '&[data-lds-appearance="dark"]': { background: `linear-gradient(45deg, ${tv('color.background.neutral.boldest')}, ${tv('color.background.neutral.bold')})`, borderColor: 'transparent', '& .lds-metric__label, & .lds-metric__value, & .lds-metric__info, & .lds-metric__note': { color: tv('color.text.inverse') } } },
  },
};
export default styles;
