/** tabs: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, S } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    /* ================= Molecules: selection and navigation ================= */
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 0, '&[data-lds-type="underline"], &[data-lds-type="underline-filled"]': { borderBottom: `1px solid ${tv('color.border')}` },
          '&[data-lds-orientation="vertical"]': { borderBottom: 0 } },
        // Long tab rows scroll sideways (scrollbar hidden) instead of MUI's measured scroll buttons.
        scroller: { overflowX: 'auto !important' as 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } },
        list: { gap: `${tv('space.100')}`, '&.MuiTabs-vertical': { gap: `${tv('space.025')}` } },
        indicator: { display: 'none' },
      },
    },
    MuiTab: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: {
        minHeight: 0, minWidth: 0, padding: `${tv('space.150')}`, gap: `${tv('space.100')}`, textTransform: 'none', font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtlest'), opacity: 1,
        '&[data-lds-size="md"]': { fontSize: `${tv('font.size.lg')}`, lineHeight: tv('font.line-height.relaxed') },
        [S.hover]: { color: tv('color.text') },
        '&.Mui-selected': { color: tv('color.text.brand') },
        // Underline types: a bar under the selected tab (0.125rem; 0.1875rem on page-level bars).
        '.MuiTabs-root[data-lds-orientation="horizontal"][data-lds-type^="underline"] &.Mui-selected::after': { content: '""', position: 'absolute', left: 0, right: 0, bottom: 0, height: `${tv('space.025')}`, borderRadius: `${tv('radius.xsmall')} ${tv('radius.xsmall')} 0 0`, background: tv('color.background.brand.bold') },
        '.MuiTabs-root[data-lds-orientation="horizontal"][data-lds-type="underline-filled"] &.Mui-selected::after, .MuiTabs-root[data-lds-orientation="horizontal"][data-lds-size="md"][data-lds-type^="underline"] &.Mui-selected::after': { height: `${tv('space.0375')}`, borderRadius: 0 },
        '&.Mui-focusVisible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)`, borderRadius: tv('radius.small') },
        '&.Mui-disabled': { color: tv('color.text.disabled') },
        // underline-filled: page-level bar, tinted active tab (product, = Figma "Underline filled")
        '.MuiTabs-root[data-lds-type="underline-filled"] &.Mui-selected': { background: tv('color.background.information') },
        // button brand / button gray (Figma): pill-less 6px buttons, no underline
        '.MuiTabs-root[data-lds-type="button-brand"] &, .MuiTabs-root[data-lds-type="button-gray"] &': { padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.small-medium') },
        '.MuiTabs-root[data-lds-type="button-brand"] &.Mui-selected': { background: tv('color.background.selected'), color: tv('color.text.selected') },
        '.MuiTabs-root[data-lds-type="button-gray"] &.Mui-selected': { background: tv('color.background.neutral'), color: tv('color.text') },
        '.MuiTabs-root[data-lds-orientation="vertical"] &': { justifyContent: 'flex-start', textAlign: 'left', padding: `${tv('space.100')} ${tv('space.150')}`, borderRadius: tv('radius.small-medium'), alignItems: 'center' },
        '.MuiTabs-root[data-lds-orientation="vertical"][data-lds-type^="underline"] &': { borderRadius: 0, borderLeft: `${tv('border.width.selected')} solid transparent` },
        '.MuiTabs-root[data-lds-orientation="vertical"][data-lds-type^="underline"] &.Mui-selected': { borderLeftColor: tv('color.background.brand.bold'), background: tv('color.background.information') },
        '& .lds-tab__count': { margin: 0 },
      } },
    },
  },
};
export default styles;
