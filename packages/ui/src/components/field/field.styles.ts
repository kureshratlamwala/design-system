/** field: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, FIELD_MSG, FIELD_LABEL } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Field parts
    '.lds-field__foot': { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: `${tv('space.150')}` },
    '.lds-field__hint': { display: 'inline-flex', color: tv('color.icon.subtlest'), cursor: 'help', borderRadius: '50%', '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
    '.lds-field__count': { ...FIELD_MSG, flex: 'none', color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
    '.lds-msg--error svg': { color: tv('color.icon.danger') },
    '.lds-msg.lds-msg--warning': { color: tv('color.text.warning'), fontWeight: tv('font.weight.medium'), '& svg': { color: tv('color.icon.warning') } },
    '.lds-msg.lds-msg--info': { '& svg': { color: tv('color.icon.subtle') } },
    '.lds-input__affix': { font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), flex: 'none' },
    '.lds-input__clear': { display: 'grid', placeItems: 'center', width: `${tv('space.300')}`, height: `${tv('space.300')}`, padding: 0, border: 0, borderRadius: '50%', background: 'none', color: tv('color.text.placeholder'), cursor: 'pointer',
      '&:hover': { background: tv('color.background.neutral'), color: tv('color.text') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.0125')}` } },
  },
  components: {
    /* ================= Molecules: fields ================= */
    MuiFormControl: { styleOverrides: { root: { gap: `${tv('space.075')}`, minWidth: 0, verticalAlign: 'top' } } },
    MuiFormLabel: { styleOverrides: { root: FIELD_LABEL, asterisk: { color: tv('color.icon.danger') } } },
    // Raw MUI <TextField label>: the label sits above the box like the Lumber Field (no floating label).
    MuiInputLabel: { defaultProps: { shrink: true }, styleOverrides: { root: { ...FIELD_LABEL, position: 'relative', transform: 'none', maxWidth: 'none', pointerEvents: 'auto', whiteSpace: 'normal' } } },
    MuiFormHelperText: { styleOverrides: { root: { ...FIELD_MSG, '&.Mui-error': { color: tv('color.text.danger'), fontWeight: tv('font.weight.medium') }, '& svg': { flex: 'none', marginTop: `${tv('space.0125')}` } } } },
  },
};
export default styles;
