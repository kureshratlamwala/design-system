/** text-field: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, FIELD } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: {
        root: { '&.MuiInputBase-multiline > .MuiInputBase-input': { minHeight: tv('component.textarea.min'), resize: 'vertical', lineHeight: tv('font.line-height.relaxed') }, ...FIELD, '&.MuiInputBase-multiline, &.lds-textarea': { padding: `${tv('space.100')} ${tv('space.150')}`, alignItems: 'stretch' },
          '&.lds-textarea textarea': { minHeight: tv('component.textarea.min'), resize: 'vertical', lineHeight: tv('font.line-height.relaxed') }, '&.MuiInputBase-adornedStart, &.MuiInputBase-adornedEnd': { paddingInline: `${tv('space.150')}` } },
        input: { padding: 0, height: 'auto', minHeight: `${tv('space.250')}`, font: 'inherit', letterSpacing: 'inherit', color: 'inherit',
          '&::placeholder': { color: tv('color.text.placeholder'), opacity: 1, fontWeight: tv('font.weight.regular') }, '&.Mui-disabled': { WebkitTextFillColor: tv('color.text.disabled'), cursor: 'not-allowed' },
          '&[type=search]::-webkit-search-cancel-button': { display: 'none' }, '&.lds-numeric': { textAlign: 'right', fontVariantNumeric: 'tabular-nums' } },
        notchedOutline: { display: 'none' },
      },
    },
    MuiInputAdornment: { styleOverrides: { root: { margin: 0, height: 'auto', maxHeight: 'none', color: tv('color.text.placeholder'), '& .MuiTypography-root': { font: tv('font.body'), color: tv('color.text.subtlest') } },
      positionStart: { marginRight: 0 }, positionEnd: { marginLeft: 0 } } },
  },
};
export default styles;
