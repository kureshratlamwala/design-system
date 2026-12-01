/** stepper: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Stepper dots (product: 1.5rem, numbers → checks)
    '.lds-step__dot': { display: 'grid', placeItems: 'center', width: `${tv('space.300')}`, height: `${tv('space.300')}`, flex: 'none', boxSizing: 'border-box', borderRadius: '50%', border: `${tv('border.width.medium')} solid ${tv('color.border')}`,
      background: tv('elevation.surface'), font: tv('font.body.medium'), color: tv('color.text.placeholder'), fontVariantNumeric: 'tabular-nums',
      '&.is-current': { borderColor: tv('color.border.selected'), color: tv('color.text.brand'), background: tv('color.background.neutral.subtle'), boxShadow: `0 0 0 ${tv('space.050')} ${tv('color.background.selected')}` },
      '&.is-done': { borderColor: 'transparent', background: tv('color.background.brand.bold'), color: tv('color.text.inverse') } },
    '.MuiStepButton-root': { margin: 0, width: 'auto', boxSizing: 'border-box', padding: `${tv('space.050')}`, borderRadius: tv('radius.small'), '&.Mui-focusVisible': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
  },
  components: {
    MuiStepper: { styleOverrides: { root: { gap: `${tv('space.100')}`, '&.MuiStepper-vertical': { gap: 0 } } } },
    MuiStep: { styleOverrides: { root: { padding: 0 } } },
    MuiStepConnector: { styleOverrides: {
      root: { flex: `0 0 ${tv('size.control.xlarge')}`, '.lds-stepper--stretch &': { flex: '1 1 auto', minWidth: `${tv('space.200')}` }, '&.MuiStepConnector-vertical': { marginLeft: `${tv('space.1375')}`, flex: 'none' } },
      line: { borderColor: tv('color.border'), borderTopWidth: `${tv('border.width.selected')}`, borderRadius: '1px', '.Mui-completed > &, .Mui-active > &': { borderColor: tv('color.background.brand.bold') } },
      vertical: { '& .MuiStepConnector-line': { minHeight: `${tv('space.300')}`, borderTopWidth: 0, borderLeftWidth: `${tv('border.width.selected')}` } } } },
    MuiStepLabel: { styleOverrides: {
      root: { gap: `${tv('space.100')}`, padding: 0, '&.Mui-disabled': { cursor: 'default' } }, iconContainer: { padding: 0 },
      // Upcoming steps: subtlest grey (passes 4.5:1 on white and on the grey sub-navigation bar).
      label: { font: tv('font.body.large'), fontWeight: tv('font.weight.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), whiteSpace: 'nowrap',
        '&.Mui-active, &.Mui-completed': { color: tv('color.text'), fontWeight: tv('font.weight.medium') } },
      labelContainer: { '& .lds-step__desc': { display: 'block', font: tv('font.body'), color: tv('color.text.subtlest'), whiteSpace: 'normal' } } } },
  },
};
export default styles;
