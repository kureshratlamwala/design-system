/** date-picker: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, FIELD_TEXT, MENU_PAPER } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    /* ================= Molecules: date and time pickers (MUI X) ================= */
    MuiPickerPopper: { styleOverrides: { paper: { ...MENU_PAPER, border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.lg'), marginTop: `${tv('space.075')}` } } },
    MuiPickersLayout: { styleOverrides: { root: { ...FIELD_TEXT, fontWeight: tv('font.weight.regular') }, contentWrapper: { padding: `${tv('space.050')}` },
      // Range presets (Figma: Today, Yesterday, This week...). MUI renders them as chips in a list.
      shortcuts: { padding: `${tv('space.150')} ${tv('space.100')}`, borderRight: `1px solid ${tv('color.border')}`, minWidth: tv('component.picker.shortcuts'),
        '& .MuiListItem-root': { padding: `0 0 ${tv('space.025')}` },
        '& .MuiChip-root': { width: '100%', justifyContent: 'flex-start', height: 'auto', padding: `${tv('space.100')} ${tv('space.125')}`, border: 0, borderRadius: `${tv('radius.small-medium')}`, background: 'transparent', font: tv('font.body.medium'), color: tv('color.text'), '&:hover': { background: tv('color.background.neutral.subtle') } },
        '& .MuiChip-label': { padding: 0 } } } },
    MuiDateCalendar: { styleOverrides: { root: { width: tv('component.picker.width'), height: 'auto', maxHeight: 'none', padding: `${tv('space.100')} ${tv('space.100')} ${tv('space.150')}` } } },
    MuiPickersCalendarHeader: { styleOverrides: { root: { margin: `0 0 ${tv('space.100')}`, padding: `0 ${tv('space.050')} 0 ${tv('space.100')}`, minHeight: `${tv('size.control.xsmall')}`, maxHeight: 'none' },
      label: { font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text') },
      switchViewButton: { color: tv('color.icon.subtle'), borderRadius: tv('radius.medium') } } },
    MuiPickersArrowSwitcher: { styleOverrides: { button: { width: `${tv('size.control.xsmall')}`, height: `${tv('size.control.xsmall')}`, color: tv('color.icon.subtle'), borderRadius: tv('radius.medium'), '&:hover': { background: tv('color.background.neutral') } } } },
    MuiDayCalendar: { styleOverrides: {
      weekDayLabel: { width: `${tv('size.control.compact')}`, height: `${tv('size.control.xsmall')}`, margin: `0 ${tv('space.0125')}`, font: tv('font.body.small'), color: tv('color.text.subtle') },
      slideTransition: { minHeight: `${tv('size.settings.nav')}` }, monthContainer: { position: 'relative' } } },
    MuiPickerDay: { styleOverrides: { root: {
      width: `${tv('size.control.compact')}`, height: `${tv('size.control.compact')}`, margin: `${tv('space.0125')}`, borderRadius: tv('radius.medium'), font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text'), fontVariantNumeric: 'tabular-nums',
      '&:hover': { background: tv('color.background.neutral') },
      '&.Mui-focusVisible': { background: tv('color.background.neutral'), outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` },
      '&.MuiPickerDay-today:not(.Mui-selected)': { border: 0, color: tv('color.text.brand'), fontWeight: tv('font.weight.semibold'), boxShadow: `inset 0 0 0 1px ${tv('color.border.brand.subtle')}` },
      '&.MuiPickerDay-dayOutsideMonth': { color: tv('color.text.placeholder') },
      '&.Mui-selected, &.Mui-selected:focus': { background: tv('color.background.brand.bold'), color: tv('color.text.inverse'), fontWeight: tv('font.weight.semibold') },
      '&.Mui-selected:hover': { background: tv('color.background.brand.bold.hovered') },
      '&.Mui-disabled:not(.Mui-selected)': { color: tv('color.icon.disabled'), fontWeight: tv('font.weight.regular') },
    } } },
    MuiDateRangePickerDay: { styleOverrides: { root: { font: tv('font.body.medium'), letterSpacing: tv('font.letter-spacing'), fontVariantNumeric: 'tabular-nums',
      '&.MuiDateRangePickerDay-today:not(.MuiDateRangePickerDay-selected)': { color: tv('color.text.brand'), fontWeight: tv('font.weight.semibold') },
      '&.MuiDateRangePickerDay-dayOutsideMonth': { color: tv('color.text.placeholder') } } } },
  },
};
export default styles;
