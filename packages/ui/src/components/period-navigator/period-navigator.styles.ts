/** period-navigator: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    /* ---- Batch 4c: specialised molecules and organisms ---- */
    // Period navigator (bordered pill with prev/next)
    '.lds-period': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.025')}`, height: tv('size.control'), padding: `0 ${tv('space.050')}`, boxSizing: 'border-box', border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'),
      background: tv('elevation.surface'), boxShadow: tv('elevation.shadow.xs'), '&[data-lds-size="sm"]': { height: tv('size.control.compact') } },
    '.lds-period__label': { padding: `0 ${tv('space.075')}`, font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
  },
};
export default styles;
