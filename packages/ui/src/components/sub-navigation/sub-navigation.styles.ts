/** sub-navigation: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { hex, tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Sub-navigation (run / lifecycle bar): grey, sticky under the top bar, three columns
    '.lds-subnav': { containerType: 'inline-size', containerName: 'lds-subnav', overflowX: 'auto', position: 'sticky', top: 'var(--subnav-top, 0)', zIndex: tv('layer.sticky'), boxSizing: 'border-box', background: tv('color.background.neutral'), borderBottom: `1px solid ${tv('color.border.bold')}`, boxShadow: tv('elevation.shadow.sticky') },
    // The side columns never shrink below their content, so nothing overlaps; a container narrower than the content scrolls.
    '.lds-subnav__inner': { display: 'grid', gridTemplateColumns: 'minmax(max-content, 1fr) auto minmax(max-content, 1fr)', minWidth: 'max-content', alignItems: 'center', gap: tv('space.200'), minHeight: `${tv('space.800')}`, padding: `0 ${tv('space.400')}`, '.lds-subnav[data-lds-size="md"] &': { minHeight: `${tv('size.row')}`, padding: `0 ${tv('space.300')}` } },
    '.lds-subnav__start': { display: 'flex', alignItems: 'center', gap: tv('space.100'), minWidth: 'max-content' },
    '.lds-subnav__center': { display: 'flex', justifyContent: 'center', minWidth: 0 },
    '.lds-subnav__end': { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: tv('space.150'), minWidth: 'max-content' },
    '.lds-subnav__back': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, padding: `${tv('space.050')} ${tv('space.075')}`, border: 0, borderRadius: tv('radius.small'), background: 'none', font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), cursor: 'pointer', whiteSpace: 'nowrap',
      '&:hover, &[data-lds-state="hover"]': { color: tv('color.text'), background: tv('color.background.neutral.hovered') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
    '.lds-subnav__back-icon': { display: 'none' },
    '.lds-subnav__meta': { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', lineHeight: tv('font.line-height.snug'), whiteSpace: 'nowrap', '& b': { font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.text.subtle') }, '& span': { font: tv('font.body.small'), color: tv('color.text.subtlest') } },
    [`@container lds-subnav (width < ${hex('component.subnav.max')})`]: { '.lds-subnav__back': { display: 'none' }, '.lds-subnav__back-icon': { display: 'inline-flex' } },
  },
};
export default styles;
