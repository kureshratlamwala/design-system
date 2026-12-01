/** toggle: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, focusOutline } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    /* ---------------- Switch: sm 36x20 (thumb 16, default), md 44x24 (thumb 20) ----------------
       MUI's small size variant sets its own padding and slide; these selectors match its specificity and win. */
    MuiSwitch: {
      defaultProps: { disableRipple: true, size: 'small' },
      styleOverrides: {
        root: { width: `${tv('size.control.large')}`, height: `${tv('space.300')}`, padding: 0, overflow: 'visible',
          '& .MuiSwitch-thumb': { width: `${tv('space.250')}`, height: `${tv('space.250')}` },
          '& .MuiSwitch-switchBase.Mui-checked': { transform: `translateX(${tv('space.250')})` },
          '&.MuiSwitch-sizeSmall': { width: `${tv('size.control.compact')}`, height: `${tv('space.250')}`, padding: 0,
            '& .MuiSwitch-thumb': { width: `${tv('space.200')}`, height: `${tv('space.200')}` },
            '& .MuiSwitch-switchBase': { padding: `${tv('space.025')}` },
            '& .MuiSwitch-switchBase.Mui-checked': { transform: `translateX(${tv('space.200')})` } },
          [`&:hover .MuiSwitch-track, &[data-lds-state="hover"] .MuiSwitch-track`]: { background: tv('color.border.input.hovered') },
          [`&:hover .Mui-checked + .MuiSwitch-track, &[data-lds-state="hover"] .Mui-checked + .MuiSwitch-track`]: { background: tv('color.background.brand.bold.hovered') },
          '&[data-lds-state="focus"] .MuiSwitch-track': focusOutline },
        switchBase: { padding: `${tv('space.025')}`, top: 0, left: 0, transitionProperty: 'transform', '&:hover, &.Mui-checked:hover': { background: 'transparent' },
          // forceState lands on the switch base (MUI forwards extra props there), so forced rules target its sibling track.
          '&[data-lds-state="hover"] + .MuiSwitch-track': { background: tv('color.border.input.hovered') },
          '&.Mui-checked[data-lds-state="hover"] + .MuiSwitch-track': { background: tv('color.background.brand.bold.hovered') },
          '&[data-lds-state="focus"] + .MuiSwitch-track': focusOutline,
          '&.Mui-checked': { color: tv('color.icon.inverse'),
          '& + .MuiSwitch-track': { opacity: 1, background: tv('color.background.brand.bold') } },
          '&.Mui-disabled + .MuiSwitch-track': { opacity: 1, background: tv('color.background.neutral') },
          '&.Mui-disabled.Mui-checked + .MuiSwitch-track': { background: tv('color.background.brand.bold.disabled') },
          '&.Mui-disabled .MuiSwitch-thumb': { color: tv('color.icon.inverse') },
          '&.Mui-focusVisible + .MuiSwitch-track': focusOutline },
        thumb: { boxShadow: tv('elevation.shadow.thumb'), color: tv('color.icon.inverse') },
        track: { borderRadius: tv('radius.full'), opacity: 1, background: tv('color.border.bold'), transition: `background-color ${tv('motion.duration.fast')}` },
      },
    },

  },
};
export default styles;
