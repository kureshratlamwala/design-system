/** popover: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, MENU_PAPER } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Popover
    '.lds-popover.MuiPopover-paper': { ...MENU_PAPER, marginTop: `${tv('space.075')}`, display: 'flex', flexDirection: 'column', maxWidth: `calc(100vw - ${tv('size.control.xsmall')})` },
    '.lds-popover__head': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: tv('space.100'), padding: `${tv('space.150')} ${tv('space.150')} 0 ${tv('space.200')}` },
    '.lds-popover__title': { margin: 0, font: tv('font.heading.xsmall'), color: tv('color.text') },
    '.lds-popover__body': { padding: `${tv('space.150')} ${tv('space.200')} ${tv('space.200')}`, font: tv('font.body'), color: tv('color.text.subtle') },
    '.lds-popover__foot': { display: 'flex', justifyContent: 'flex-end', gap: tv('space.100'), padding: `${tv('space.150')} ${tv('space.200')}`, borderTop: `1px solid ${tv('color.border')}` },
  },
  components: {
    MuiPopover: { styleOverrides: { paper: { ...MENU_PAPER, marginTop: `${tv('space.075')}` } } },
  },
};
export default styles;
