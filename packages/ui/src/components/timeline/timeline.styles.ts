/** timeline: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Timeline
    '.lds-timeline': { margin: 0, padding: 0, listStyle: 'none', font: tv('font.body'), letterSpacing: tv('font.letter-spacing'),
      '&[data-lds-variant="list"]': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), background: tv('elevation.surface'), overflow: 'hidden' } },
    '.lds-timeline__item': { '--tl-tone': tv('color.icon.subtlest'), '--tl-ring': tv('color.border.bold'),
      '&[data-lds-tone="success"]': { '--tl-tone': tv('color.text.success'), '--tl-ring': tv('color.border.success.bold') },
      '&[data-lds-tone="warning"]': { '--tl-tone': tv('color.text.warning'), '--tl-ring': tv('color.border.warning') },
      '&[data-lds-tone="danger"]': { '--tl-tone': tv('color.text.danger'), '--tl-ring': tv('color.border.danger.bold') },
      '&[data-lds-tone="brand"]': { '--tl-tone': tv('color.icon.brand'), '--tl-ring': tv('color.border.information.bold') },
      '.lds-timeline[data-lds-variant="rail"] &': { display: 'grid', gridTemplateColumns: `${tv('space.150')} minmax(0, 1fr)`, columnGap: tv('space.150') },
      '.lds-timeline[data-lds-variant="list"] &': { display: 'grid', gridTemplateColumns: `${tv('space.100')} minmax(0, 1fr) auto`, alignItems: 'center', columnGap: tv('space.150'), padding: `${tv('space.150')} ${tv('space.175')}` } },
    '.lds-timeline[data-lds-variant="list"] > .lds-timeline__item + .lds-timeline__item': { borderTop: `1px solid ${tv('color.border')}` },
    '.lds-timeline__marker': { position: 'relative', display: 'flex', justifyContent: 'center',
      '.lds-timeline[data-lds-variant="rail"] &::before': { content: '""', position: 'absolute', top: 0, bottom: 0, left: `calc(50% - ${tv('space.0125')})`, width: `${tv('space.025')}`, background: tv('color.border') },
      '.lds-timeline[data-lds-variant="rail"] .lds-timeline__item:first-child > &::before': { top: `${tv('space.075')}` },
      '.lds-timeline[data-lds-variant="rail"] .lds-timeline__item:last-child > &::before': { bottom: 'auto', height: `${tv('space.075')}` } },
    '.lds-timeline__dot': { position: 'relative', width: `${tv('space.125')}`, height: `${tv('space.125')}`, borderRadius: '50%', background: 'var(--tl-tone)', boxShadow: `0 0 0 ${tv('border.width.indicator')} ${tv('elevation.surface')}`,
      '.lds-timeline[data-lds-variant="rail"] &': { marginTop: `${tv('space.050')}` },
      '.lds-timeline[data-lds-variant="list"] &': { width: `${tv('space.100')}`, height: `${tv('space.100')}`, boxShadow: 'none' },
      '.lds-timeline[data-lds-variant="rail"] .is-current &': { width: `${tv('space.150')}`, height: `${tv('space.150')}`, marginTop: `${tv('space.0375')}`, boxShadow: `0 0 0 ${tv('border.width.indicator')} ${tv('elevation.surface')}, 0 0 0 ${tv('space.0625')} var(--tl-ring)` } },
    '.lds-timeline__body': { display: 'flex', flexDirection: 'column', gap: `${tv('space.025')}`, paddingBottom: tv('space.250'), minWidth: 0, '.lds-timeline__item:last-child &': { paddingBottom: 0 } },
    '.lds-timeline__status': { marginBottom: `${tv('space.050')}` },
    '.lds-timeline__title': { font: tv('font.heading.xsmall'), color: tv('color.text'), minWidth: 0, '.lds-timeline[data-lds-variant="list"] &': { font: tv('font.body.medium') } },
    '.lds-timeline__desc': { color: tv('color.text.subtlest') },
    '.lds-timeline__time': { font: tv('font.body.small'), color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' },
    '.lds-timeline__extra': { marginTop: tv('space.100') },
  },
};
export default styles;
