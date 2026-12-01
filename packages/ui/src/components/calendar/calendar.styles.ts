/** calendar: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Month calendar
    '.lds-cal': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), minWidth: 0, font: tv('font.body'), letterSpacing: tv('font.letter-spacing') },
    '.lds-cal__head': { display: 'flex', alignItems: 'center', gap: tv('space.150') },
    '.lds-cal__title': { margin: 0, minWidth: tv('component.calendar.title'), textAlign: 'center', font: tv('font.heading.small'), color: tv('color.text') },
    '.lds-cal__actions': { marginLeft: 'auto', display: 'flex', gap: tv('space.100') },
    '.lds-cal__grid': { width: '100%', tableLayout: 'fixed', borderCollapse: 'separate', borderSpacing: 0, border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), overflow: 'hidden', background: tv('elevation.surface'),
      '& th': { padding: `${tv('space.100')}`, background: tv('color.background.neutral.subtle'), borderBottom: `1px solid ${tv('color.border')}`, font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), color: tv('color.text.subtlest'), textAlign: 'center',
        '& abbr': { textDecoration: 'none' } },
      '& th + th, & td + td': { borderLeft: `1px solid ${tv('color.border')}` }, '& tr + tr td': { borderTop: `1px solid ${tv('color.border')}` } },
    '.lds-cal__cell': { height: tv('component.calendar.cell'), padding: `${tv('space.075')}`, verticalAlign: 'top', '&.is-outside': { background: tv('color.background.neutral.subtlest') } },
    '.lds-cal__day': { display: 'inline-grid', placeItems: 'center', minWidth: `${tv('space.275')}`, height: `${tv('space.275')}`, borderRadius: '50%', font: tv('font.body.small'), fontWeight: tv('font.weight.semibold'), color: tv('color.text.subtle'),
      '.is-outside &': { color: tv('color.text.placeholder') }, '.is-today &': { background: tv('color.background.brand.bold'), color: tv('color.text.inverse') } },
    '.lds-cal__events': { display: 'flex', flexDirection: 'column', gap: `${tv('space.050')}`, margin: `${tv('space.050')} 0 0`, padding: 0, listStyle: 'none', minWidth: 0 },
    '.lds-cal__event': { display: 'block', width: '100%', boxSizing: 'border-box', padding: `${tv('space.0375')} ${tv('space.075')}`, border: 0, borderLeft: `${tv('border.width.indicator')} solid currentColor`, borderRadius: tv('component.calendar.event.radius'), textAlign: 'left',
      font: `600 ${tv('component.calendar.event.size')}/1.3 ${tv('font.family.sans')}`, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: tv('color.text.information'), background: tv('color.background.information'),
      '&[data-lds-tone="neutral"]': { color: tv('color.text.subtle'), background: tv('color.background.neutral') }, '&[data-lds-tone="success"]': { color: tv('color.text.success'), background: tv('color.background.success') },
      '&[data-lds-tone="warning"]': { color: tv('color.text.warning'), background: tv('color.background.warning') }, '&[data-lds-tone="danger"]': { color: tv('color.text.danger'), background: tv('color.background.danger') },
      '&[data-lds-tone="discovery"]': { color: tv('color.text.discovery'), background: tv('color.background.discovery') },
      'button&': { cursor: 'pointer', '&:hover': { filter: 'brightness(0.97)' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.0125')}` } } },
    '.lds-cal__more': { font: tv('font.body.small'), color: tv('color.text.subtlest'), paddingLeft: `${tv('space.075')}` },
  },
};
export default styles;
