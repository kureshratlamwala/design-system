/** filters-panel: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Filters panel (payroll run, time off, timesheets): category rail beside the chosen category's options.
    '.lds-fpanel': { flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: `${tv('component.filters-panel.rail')} minmax(0, 1fr)` },
    '.lds-fpanel__rail': { display: 'flex', flexDirection: 'column', gap: tv('space.200'), padding: tv('space.200'), borderRight: `1px solid ${tv('color.border')}`, overflowY: 'auto', minHeight: 0 },
    '.lds-fpanel__group': { display: 'flex', flexDirection: 'column', gap: tv('space.025') },
    '.lds-fpanel__group-title': { padding: `0 ${tv('space.100')} ${tv('space.050')}`, font: tv('font.body.small'), letterSpacing: tv('font.letter-spacing.caps'), textTransform: 'uppercase', color: tv('color.text.subtlest') },
    '.lds-fpanel__cat': { display: 'flex', alignItems: 'center', gap: tv('space.100'), width: '100%', padding: `${tv('space.100')} ${tv('space.100')}`, border: 0, borderRadius: tv('radius.medium'), background: 'none', textAlign: 'left', cursor: 'pointer',
      font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), transition: `background ${tv('motion.duration.fast')}`,
      '&:hover': { background: tv('color.background.neutral.subtle') }, '&.is-current': { background: tv('color.background.brand.subtlest'), color: tv('color.text.selected') },
      '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` } },
    '.lds-fpanel__dot': { flex: 'none', width: tv('space.075'), height: tv('space.075'), borderRadius: tv('radius.full'), background: 'transparent', '&[data-on]': { background: tv('color.icon.brand') } },
    '.lds-fpanel__options': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), padding: `${tv('space.200')} ${tv('space.300')}`, overflowY: 'auto', minHeight: 0 },
    '.lds-fpanel__head': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: tv('size.control.xsmall') },
    '.lds-fpanel__count': { font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
    '.lds-fpanel__list': { display: 'flex', flexDirection: 'column' },
    '.lds-fpanel__opt': { padding: `${tv('space.125')} 0`, '&.is-all': { borderBottom: `1px solid ${tv('color.border')}`, marginBottom: tv('space.050') } },
    '.lds-fpanel__empty': { display: 'flex', alignItems: 'center', gap: tv('space.100'), margin: 0, padding: `${tv('space.200')} 0`, color: tv('color.text.subtlest') },
    '.lds-fpanel__match': { font: tv('font.body'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
  },
};
export default styles;
