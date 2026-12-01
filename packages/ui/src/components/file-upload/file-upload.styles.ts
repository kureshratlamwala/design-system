/** file-upload: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // File upload
    '.lds-upload': { display: 'flex', flexDirection: 'column', gap: `${tv('space.150')}` },
    '.lds-upload__zone': { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: `${tv('space.050')}`, width: '100%', padding: `${tv('space.250')} ${tv('space.300')}`, border: `1px dashed ${tv('color.border.bold')}`, borderRadius: tv('radius.medium'),
      background: tv('elevation.surface'), textAlign: 'center', font: tv('font.body'), color: tv('color.text.subtlest'), cursor: 'pointer', transition: `border-color ${tv('motion.duration.fast')}, background ${tv('motion.duration.fast')}`,
      '&:hover, &.is-drag, &[data-lds-state="hover"]': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest') },
      '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
      '&.is-disabled': { cursor: 'not-allowed', background: tv('color.background.neutral.subtle'), borderColor: tv('color.border.bold') },
      '&.is-error': { borderColor: tv('color.border.danger.bold') } },
    '.lds-upload__icon': { display: 'grid', placeItems: 'center', width: `${tv('size.control')}`, height: `${tv('size.control')}`, marginBottom: `${tv('space.100')}`, border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), color: tv('color.icon.subtle'), boxShadow: tv('elevation.shadow.xs'), background: tv('elevation.surface') },
    '.lds-upload__title': { font: tv('font.body.medium'), color: tv('color.text') },
    '.lds-upload__link': { fontWeight: tv('font.weight.semibold'), color: tv('color.link') },
    '.lds-upload__hint': { font: tv('font.body.small'), color: tv('color.text.subtle') },
    '.lds-upload__list': { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: `${tv('space.100')}` },
    '.lds-file': { display: 'flex', alignItems: 'flex-start', gap: `${tv('space.150')}`, padding: `${tv('space.150')} ${tv('space.175')}`, border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.medium'), background: tv('elevation.surface') },
    '.lds-file.is-error': { borderColor: tv('color.border.danger.bold'), background: tv('color.background.danger') },
    '.lds-file__type': { flex: 'none', display: 'grid', placeItems: 'center', width: `${tv('size.control.xsmall')}`, height: `${tv('size.control')}`, color: tv('color.icon.brand') },
    '.lds-file.is-error .lds-file__type': { color: tv('color.icon.danger') },
    '.lds-file__body': { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: `${tv('space.050')}` },
    '.lds-file__name': { font: tv('font.body.medium'), color: tv('color.text'), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    '.lds-file__meta': { font: tv('font.body.small'), color: tv('color.text.subtle') },
    '.lds-file.is-error .lds-file__meta': { color: tv('color.text.danger') },
    '.lds-file__progress': { display: 'flex', alignItems: 'center', gap: `${tv('space.150')}`, marginTop: `${tv('space.050')}` },
    '.lds-file__progress .MuiLinearProgress-root': { flex: 1 },
    '.lds-file__pct': { font: tv('font.body.small'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums', minWidth: `${tv('size.control.compact')}`, textAlign: 'right' },
    '.lds-file__done': { display: 'inline-flex', color: tv('color.icon.success') },
  },
};
export default styles;
