/** radio: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, focusOutline } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiRadio: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          padding: 0, '&:hover': { background: 'transparent' },
          '& .lds-rdo': { display: 'grid', placeItems: 'center', width: `${tv('space.200')}`, height: `${tv('space.200')}`, borderRadius: '50%', border: `1px solid ${tv('color.border.bold')}`, background: tv('elevation.surface'), transition: `border-color ${tv('motion.duration.fast')}` },
          '&[data-lds-size="md"] .lds-rdo': { width: `${tv('space.250')}`, height: `${tv('space.250')}` },
          '&:hover .lds-rdo, &[data-lds-state="hover"] .lds-rdo': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest') },
          '&.Mui-checked .lds-rdo': { borderColor: tv('color.border.selected'), background: tv('color.background.brand.subtlest') },
          '&.Mui-checked .lds-rdo::after': { content: '""', width: `${tv('space.075')}`, height: `${tv('space.075')}`, borderRadius: '50%', background: tv('color.background.brand.bold') },
          '&[data-lds-size="md"].Mui-checked .lds-rdo::after': { width: `${tv('space.100')}`, height: `${tv('space.100')}` },
          '&.Mui-disabled .lds-rdo': { background: tv('color.background.neutral'), borderColor: tv('color.border') },
          '&.Mui-disabled.Mui-checked .lds-rdo::after': { background: tv('color.icon.disabled') },
          '&:has(input:focus-visible) .lds-rdo, &[data-lds-state="focus"] .lds-rdo': focusOutline,
        },
      },
    },
  },
};
export default styles;
