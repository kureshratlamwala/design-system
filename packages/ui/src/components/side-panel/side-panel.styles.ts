/** side-panel: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    '.lds-panel__head': { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: tv('space.200'), padding: `${tv('space.275')} ${tv('space.400')} ${tv('space.225')}`, borderBottom: `1px solid ${tv('color.border.bold')}` },
    '.lds-panel__leading': { flex: 'none', display: 'flex', alignItems: 'center' },
    '.lds-panel__head:has(.lds-panel__leading)': { alignItems: 'center' },
    '.lds-panel__titles': { minWidth: 0, flex: 1 },
    '.lds-panel__eyebrow': { marginBottom: `${tv('space.050')}`, font: tv('font.body.small'), fontWeight: tv('font.weight.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest') },
    '.lds-panel__body.is-flush': { padding: 0, display: 'flex', minHeight: 0 },
    '.lds-psection': { minWidth: 0, display: 'flex', flexDirection: 'column', gap: tv('space.200'), font: tv('font.body'), color: tv('color.text.subtle'),
      '&[data-lds-appearance="card"]': { background: tv('elevation.surface'), border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.xlarge'), padding: `${tv('space.250')} ${tv('space.250')} ${tv('space.300')}` },
      '&[data-lds-appearance="plain"]': { gap: tv('space.100') },
      '.lds-panel__body:not(.is-sunken) > & + &': { marginTop: tv('space.250') } },
    '.lds-psection__head': { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: tv('space.200'),
      '[data-lds-appearance="card"] > &': { paddingBottom: tv('space.150'), borderBottom: `1px solid ${tv('color.border')}` } },
    '.lds-psection__titles': { minWidth: 0 },
    '.lds-psection__title': { margin: 0, font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
    '.lds-psection__desc': { margin: `${tv('space.050')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest') },
    '.lds-psection__actions': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flex: 'none' },
    '.lds-panel__title': { margin: 0, font: tv('font.heading.large'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
    '.lds-panel__subtitle': { marginTop: `${tv('space.075')}`, font: tv('font.body'), color: tv('color.text.subtlest') },
    '.lds-panel__head-actions': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flex: 'none' },
    '.lds-panel__tabs': { padding: `0 ${tv('space.400')}`, borderBottom: `1px solid ${tv('color.border')}`, '& .MuiTabs-root': { borderBottom: 0 } },
    '.lds-panel__body': { containerType: 'inline-size', flex: 1, overflow: 'auto', padding: `${tv('space.350')} ${tv('space.400')} ${tv('space.450')}`, minHeight: 0, font: tv('font.body'), color: tv('color.text.subtle'),
      '&.is-sunken': { background: tv('color.background.neutral'), display: 'flex', flexDirection: 'column', gap: tv('space.200'), padding: `${tv('space.150')} ${tv('space.400')} ${tv('space.400')}` } },
    '.lds-panel__foot': { display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: tv('space.150'), padding: `${tv('space.175')} ${tv('space.400')}`, borderTop: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface') },
    '.lds-psection > .lds-dl[data-lds-variant="table"]:not(.is-bordered) > .lds-dl__row': { paddingInline: 0 },
  },
  components: {
    MuiDrawer: { styleOverrides: { paper: { display: 'flex', flexDirection: 'column', maxWidth: '100%', boxShadow: tv('elevation.shadow.lg'), borderRadius: `${tv('radius.large')} 0 0 ${tv('radius.large')}`,
      // Three sizes as shares of the screen (product: 25% summaries, 50% employee detail, 75% editing).
      '&[data-lds-size="sm"]': { width: `max(${tv('size.panel.small')}, min(${tv('size.panel.small.min')}, 100%))` },
      '&[data-lds-size="md"]': { width: `max(${tv('size.panel.medium')}, min(${tv('size.panel.medium.min')}, 100%))` },
      '&[data-lds-size="lg"]': { width: tv('size.panel.large') } } } },
  },
};
export default styles;
