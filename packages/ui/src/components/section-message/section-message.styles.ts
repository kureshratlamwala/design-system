/** section-message: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    /* ================= Molecules: feedback (MUI Alert = SectionMessage) ================= */
    MuiAlert: {
      styleOverrides: {
        root: { gap: tv('space.200'), padding: tv('space.200'), border: '1px solid', borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.xs'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), alignItems: 'flex-start',
          '&[data-lds-appearance="information"], &.MuiAlert-standard.MuiAlert-colorInfo:not([data-lds-appearance])': { background: tv('color.background.information'), borderColor: tv('color.border.information'), color: tv('color.text.information') },
          '&[data-lds-appearance="success"], &.MuiAlert-standard.MuiAlert-colorSuccess:not([data-lds-appearance])': { background: tv('color.background.success'), borderColor: tv('color.border.success'), color: tv('color.text.success') },
          '&[data-lds-appearance="warning"], &.MuiAlert-standard.MuiAlert-colorWarning:not([data-lds-appearance])': { background: tv('color.background.warning'), borderColor: tv('color.border.warning'), color: tv('color.text.warning') },
          '&[data-lds-appearance="error"], &.MuiAlert-standard.MuiAlert-colorError:not([data-lds-appearance])': { background: tv('color.background.danger'), borderColor: tv('color.border.danger'), color: tv('color.text.danger') },
          '&[data-lds-appearance="discovery"]': { background: tv('color.background.discovery'), borderColor: tv('color.border.discovery'), color: tv('color.text.discovery') },
          '&[data-lds-appearance="neutral"]': { background: tv('color.background.neutral.subtle'), borderColor: tv('color.border'), color: tv('color.text.subtle') } },
        icon: { margin: 0, padding: 0, opacity: 1, color: 'inherit', '[data-lds-appearance="warning"] &': { color: tv('color.icon.warning') }, '[data-lds-appearance="error"] &': { color: tv('color.icon.danger') }, '[data-lds-appearance="neutral"] &': { color: tv('color.icon.subtle') } },
        message: { padding: 0, flex: 1, minWidth: 0, fontWeight: tv('font.weight.medium'), lineHeight: tv('font.line-height.comfortable'), overflow: 'visible' },
        action: { margin: 0, padding: 0, alignSelf: 'flex-start' },
      },
    },
    MuiAlertTitle: { styleOverrides: { root: { margin: `0 0 ${tv('space.025')}`, font: 'inherit', fontWeight: tv('font.weight.semibold'), lineHeight: tv('font.line-height.comfortable'), letterSpacing: 'inherit' } } },

  },
};
export default styles;
