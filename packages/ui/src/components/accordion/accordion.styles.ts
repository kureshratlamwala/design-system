/** accordion: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Avatar item (person cell)
    // Accordion containers
    '.lds-accordion': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), background: tv('elevation.surface'), overflow: 'hidden',
      '&[data-lds-appearance="cards"]': { border: 0, background: 'none', overflow: 'visible', display: 'flex', flexDirection: 'column', gap: tv('space.150'), '& > .MuiAccordion-root': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), background: tv('elevation.surface'), overflow: 'hidden' } } },
    '.lds-accordion .MuiAccordion-root.has-actions': { position: 'relative', '& > .MuiAccordion-heading .MuiAccordionSummary-root': { paddingRight: tv('component.accordion.actions.reserve') } },
    '.lds-accordion__actions': { position: 'absolute', top: 0, right: `${tv('space.200')}`, height: tv('component.accordion.head'), display: 'flex', alignItems: 'center', gap: tv('space.100'), zIndex: 1,
      '.lds-accordion[data-lds-appearance="cards"] &': { height: tv('component.accordion.head.cards'), right: tv('space.250') } },
    '.lds-accordion__meta': { marginLeft: 'auto', fontWeight: tv('font.weight.medium'), color: tv('color.text.subtlest'), fontVariantNumeric: 'tabular-nums', paddingLeft: tv('space.150') },
  },
  components: {
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0, square: true },
      styleOverrides: { root: { background: 'transparent', '&::before': { display: 'none' }, '& + &': { borderTop: `1px solid ${tv('color.border')}` }, '&.Mui-disabled': { background: 'transparent' } } },
    },
    MuiAccordionSummary: { styleOverrides: {
      root: { minHeight: 0, padding: `${tv('space.175')} ${tv('space.200')}`, gap: tv('space.150'), font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'),
        background: tv('elevation.surface'), transition: `background ${tv('motion.duration.fast')}`,
        '&.Mui-expanded': { background: tv('color.background.neutral') }, '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.hovered') },
        '.lds-accordion[data-lds-header="plain"] &': { '&.Mui-expanded': { background: tv('elevation.surface') }, '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') } },
        '&.Mui-focusVisible, &[data-lds-state="focus"]': { background: 'transparent', outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` }, '&.Mui-disabled': { opacity: 1, color: tv('color.text.disabled') },
        '.lds-accordion[data-lds-appearance="cards"] &': { minHeight: tv('component.accordion.head.cards'), padding: `0 ${tv('space.250')}` } },
      content: { margin: 0, alignItems: 'center', gap: tv('space.150'), minWidth: 0 },
      expandIconWrapper: { color: tv('color.text.placeholder'), order: -1, '.lds-accordion[data-lds-chevron="end"] &': { order: 0 } } } },
    MuiAccordionDetails: { styleOverrides: { root: { padding: `${tv('space.050')} ${tv('space.200')} ${tv('space.200')}`, font: tv('font.body'), color: tv('color.text.subtle'), '.lds-accordion[data-lds-appearance="cards"] &': { padding: `${tv('space.200')} ${tv('space.250')} ${tv('space.250')}`, borderTop: `1px solid ${tv('color.border')}` } } } },

  },
};
export default styles;
