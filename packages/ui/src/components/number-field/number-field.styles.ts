/** number-field: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, FIELD } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    /* ---- Phase C: gap components ---- */
    // Number field (Base UI): the same field box as TextField, focus from inside, quiet − + steppers at the end.
    '.lds-numfield': { ...FIELD, paddingRight: `${tv('space.050')}`, '&:focus-within': { outline: 'none', borderColor: tv('color.border.focused'), boxShadow: `${tv('elevation.shadow.xs')}, ${tv('focus.ring')}` },
      '&.is-error:focus-within': { borderColor: tv('color.border.danger.bold'), boxShadow: `${tv('elevation.shadow.xs')}, ${tv('focus.ring.danger')}` } },
    '.lds-numfield__input': { flex: 1, minWidth: 0, height: '100%', padding: 0, border: 0, outline: 'none', background: 'transparent', font: 'inherit', color: 'inherit', textAlign: 'right', fontVariantNumeric: 'tabular-nums',
      '&::placeholder': { color: tv('color.text.placeholder') }, '&:disabled': { cursor: 'not-allowed', color: tv('color.text.disabled') } },
    '.lds-numfield__steps': { display: 'inline-flex', gap: `${tv('space.025')}`, flex: 'none' },
    '.lds-numfield__step': { display: 'grid', placeItems: 'center', width: `${tv('size.control.xxsmall')}`, height: `${tv('size.control.xxsmall')}`, padding: 0, border: 0, borderRadius: tv('radius.small-medium'), background: 'none', color: tv('color.icon.subtle'), cursor: 'pointer',
      '&:hover:not(:disabled)': { background: tv('color.background.neutral.subtle'), color: tv('color.text') }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
      '&:disabled, &[data-disabled]': { color: tv('color.icon.disabled'), cursor: 'not-allowed' } },
  },
};
export default styles;
