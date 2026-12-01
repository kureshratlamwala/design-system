/** avatar: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    /* ---------------- Avatar: Figma sizes xs 24 · sm 32 · md 40 · lg 48 · xl 56 · 2xl 64; brand tint (product) ---------------- */
    MuiAvatar: {
      styleOverrides: {
        root: { background: tv('color.background.selected'), color: tv('color.text.selected'), fontWeight: tv('font.weight.semibold'), letterSpacing: 0, overflow: 'visible',
          '& img': { borderRadius: '50%' },
          '&[data-lds-size="xs"]': { width: `${tv('space.300')}`, height: `${tv('space.300')}`, fontSize: `${tv('font.size.2xs')}` },
          '&[data-lds-size="sm"]': { width: `${tv('size.control.xsmall')}`, height: `${tv('size.control.xsmall')}`, fontSize: `${tv('font.size.xs')}` },
          '&[data-lds-size="md"]': { width: `${tv('size.control')}`, height: `${tv('size.control')}`, fontSize: `${tv('font.size.md')}` },
          '&[data-lds-size="lg"]': { width: `${tv('size.control.xlarge')}`, height: `${tv('size.control.xlarge')}`, fontSize: `${tv('font.size.lg')}` },
          '&[data-lds-size="xl"]': { width: `${tv('size.row')}`, height: `${tv('size.row')}`, fontSize: `${tv('font.size.xl')}` },
          '&[data-lds-size="2xl"]': { width: `${tv('space.800')}`, height: `${tv('space.800')}`, fontSize: `${tv('font.size.2xl')}` },
          '&[data-lds-placeholder="true"]': { background: tv('color.background.neutral'), color: tv('color.icon.subtle') },
          '& .lds-avatar-status': { position: 'absolute', right: 0, bottom: 0, width: tv('component.avatar.status'), height: tv('component.avatar.status'), minWidth: `${tv('space.075')}`, minHeight: `${tv('space.075')}`, borderRadius: '50%', boxShadow: `0 0 0 ${tv('border.width.medium')} ${tv('elevation.surface')}`, background: tv('color.icon.subtlest') },
          '& .lds-avatar-status[data-status="online"]': { background: tv('color.background.success.bold') },
          '& .lds-avatar-status[data-status="away"]': { background: tv('palette.yellow.500') },
          '& .lds-avatar-status[data-status="busy"]': { background: tv('color.icon.danger') } },
      },
    },
    MuiAvatarGroup: { styleOverrides: { avatar: { border: `${tv('border.width.selected')} solid ${tv('elevation.surface')}`, '&.MuiAvatar-colorDefault': { background: tv('color.background.neutral'), color: tv('color.text.subtle') } } } },

  },
};
export default styles;
