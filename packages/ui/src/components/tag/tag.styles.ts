/** tag: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Tags (Figma "Tags": sizes sm/md/lg, avatar, dot, count, close, checkbox)
    '.lds-tag': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.075')}`, maxWidth: '100%', height: `${tv('size.control.xxsmall')}`, padding: `0 ${tv('space.125')}`, boxSizing: 'border-box', border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.small-medium'),
      background: tv('elevation.surface'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'), whiteSpace: 'nowrap', verticalAlign: 'middle',
      '&[data-lds-size="sm"]': { height: `${tv('space.300')}`, padding: `0 ${tv('space.100')}`, fontSize: `${tv('font.size.xs')}`, gap: `${tv('space.050')}` },
      '&[data-lds-size="lg"]': { height: `${tv('size.control.xsmall')}`, padding: `0 ${tv('space.150')}` },
      '&.is-removable': { paddingRight: `${tv('space.050')}` }, '&.has-avatar': { paddingLeft: `${tv('space.050')}` },
      '&.is-selected, &[aria-pressed="true"]': { background: tv('color.background.selected'), borderColor: tv('color.border.brand.subtle'), color: tv('color.text.selected') },
      '&.is-more': { background: tv('color.background.neutral'), borderColor: 'transparent', fontWeight: tv('font.weight.semibold'), cursor: 'default' } },
    'button.lds-tag': { cursor: 'pointer', '&:hover, &[data-lds-state="hover"]': { background: tv('color.background.neutral.subtle') }, '&.is-selected:hover, &[aria-pressed="true"]:hover': { background: tv('color.background.selected.hovered') },
      '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` }, '&:disabled': { color: tv('color.text.disabled'), cursor: 'not-allowed' } },
    '.lds-tag:has(.lds-tag__remove:focus-visible), span.lds-tag[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
    '.lds-tag .lds-cbx': { display: 'grid', placeItems: 'center', width: `${tv('space.175')}`, height: `${tv('space.175')}`, borderRadius: tv('radius.xsmall'), border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), color: tv('color.icon.inverse') },
    '.lds-tag[aria-pressed="true"] .lds-cbx': { background: tv('color.background.brand.bold'), borderColor: tv('color.background.brand.bold') },
    '.lds-tags': { display: 'flex', alignItems: 'center', gap: tv('space.100'), flexWrap: 'wrap', minWidth: 0, '&.is-single': { flexWrap: 'nowrap', overflow: 'hidden' }, '&.is-end': { justifyContent: 'flex-end' } },
  },
};
export default styles;
