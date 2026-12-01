/** detail-list: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Detail list (product key/value rows, definition table and strip)
    '.lds-dl': { margin: 0, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      '&[data-lds-variant="table"]': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), overflow: 'hidden', background: tv('elevation.surface') },
      '&[data-lds-variant="strip"]': { display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', gap: tv('space.250'), padding: `${tv('space.150')} ${tv('space.200')}`, border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'), background: tv('color.background.neutral.subtle') },
      '&[data-lds-variant="stacked"]': { display: 'grid', gridTemplateColumns: 'repeat(var(--dl-cols, 2), minmax(0, 1fr))', gap: `${tv('space.200')} ${tv('space.300')}` } },
    '.lds-dl__row': { minWidth: 0,
      '.lds-dl[data-lds-variant="table"] &': { display: 'grid', gridTemplateColumns: `minmax(0, var(--dl-label, ${tv('component.detail-list.label')})) minmax(min-content, 1fr)`, gap: tv('space.200'), padding: `${tv('space.175')} ${tv('space.250')}` },
      '.lds-dl[data-lds-variant="strip"] &': { display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}` },
      '.lds-dl[data-lds-variant="stacked"] &': { display: 'flex', flexDirection: 'column', gap: `${tv('space.050')}` } },
    '.lds-dl.is-bordered': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), '& > .lds-dl__row': { padding: `${tv('space.150')} ${tv('space.200')}` } },
    '.lds-dl[data-lds-align="end"] > .lds-dl__row > .lds-dl__value': { textAlign: 'right', fontWeight: tv('font.weight.semibold'), color: tv('color.text') },
    '.lds-dl[data-lds-variant="table"] > .lds-dl__row + .lds-dl__row': { borderTop: `1px solid ${tv('color.border')}` },
    '.lds-dl[data-lds-variant="strip"] > .lds-dl__row + .lds-dl__row': { paddingLeft: tv('space.250'), borderLeft: `1px solid ${tv('color.border.bold')}` },
    '.lds-dl__label': { margin: 0, color: tv('color.text.subtlest'), fontWeight: tv('font.weight.regular'), '.lds-dl[data-lds-variant="strip"] &': { fontWeight: tv('font.weight.medium') } },
    '.lds-dl__value': { margin: 0, minWidth: 0, fontWeight: tv('font.weight.medium'), color: tv('color.text.subtle'), overflowWrap: 'break-word', '.lds-dl[data-lds-variant="strip"] &': { font: tv('font.metric.medium'), color: tv('color.text') }, '.lds-dl[data-lds-variant="stacked"] &': { color: tv('color.text') } },
    '.lds-dl__value.is-empty': { color: tv('color.text.subtlest'), fontWeight: tv('font.weight.regular') },
  },
};
export default styles;
