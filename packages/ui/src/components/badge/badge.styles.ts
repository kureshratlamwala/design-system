/** badge: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, BADGE_COLORS } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    /* ---------------- Chip = Badge (Figma LDS Badges). Colour sets CSS variables; variant, shape and size consume them. ---------------- */
    MuiChip: {
      styleOverrides: {
        root: {
          height: 'auto', border: '1px solid', fontWeight: tv('font.weight.medium'), letterSpacing: tv('font.letter-spacing'), maxWidth: '100%', gap: `${tv('space.075')}`, verticalAlign: 'middle',
          ...BADGE_COLORS,
          '& .MuiChip-label': { padding: 0, overflow: 'hidden', textOverflow: 'ellipsis' },
          '& .MuiChip-icon': { margin: 0, color: 'var(--b-dot)', flex: 'none' },
          '& .lds-badge-dot': { width: `${tv('space.075')}`, height: `${tv('space.075')}`, borderRadius: '50%', background: 'var(--b-dot)', flex: 'none' },
          '& .MuiChip-avatar': { margin: 0, width: `${tv('space.200')}`, height: `${tv('space.200')}`, fontSize: `${tv('font.size.4xs')}` },
          '& .MuiChip-deleteIcon': { margin: 0, color: 'var(--b-dot)', width: `${tv('size.icon.small')}`, height: `${tv('size.icon.small')}`, padding: `${tv('space.025')}`, borderRadius: tv('radius.small'), '&:hover': { color: 'var(--b-fg)', background: 'var(--b-bd)' } },
          /* sizes (Figma): sm 1.375rem (0.125rem 0.5rem, 12/18), md 1.5rem (0.125rem 0.625rem, 14/20), lg 1.75rem (0.25rem 0.75rem, 14/20); padding includes the 1px border */
          '&[data-lds-size="sm"]': { padding: `${tv('space.0125')} ${tv('space.0875')}`, fontSize: `${tv('font.size.xs')}`, lineHeight: `${tv('font.line-height.badge')}`, gap: `${tv('space.050')}` },
          '&[data-lds-size="md"]': { padding: `${tv('space.0125')} ${tv('space.1125')}`, fontSize: `${tv('font.size.md')}`, lineHeight: `${tv('font.line-height.sm')}` },
          '&[data-lds-size="lg"]': { padding: `${tv('space.0375')} ${tv('space.1375')}`, fontSize: `${tv('font.size.md')}`, lineHeight: `${tv('font.line-height.sm')}` },
          '&[data-lds-shape="square"][data-lds-size="sm"]': { paddingInline: `${tv('space.0625')}` },
          '&[data-lds-shape="square"][data-lds-size="md"]': { paddingInline: `${tv('space.0875')}` },
          '&[data-lds-shape="square"][data-lds-size="lg"]': { paddingInline: `${tv('space.1125')}` },
          '&[data-lds-close="true"]': { paddingRight: `${tv('space.0375')}`, gap: `${tv('space.025')}` },
          // Icon only: a circle (pill) or square with the icon centred. MUI's empty label and the icon's margins are removed.
          '&[data-lds-icon-only="true"]': { justifyContent: 'center', gap: 0, '& .MuiChip-label': { display: 'none' }, '& .MuiChip-icon': { margin: 0 } },
          '&[data-lds-icon-only="true"][data-lds-size="sm"]': { padding: `${tv('space.0375')}` },
          '&[data-lds-icon-only="true"][data-lds-size="md"]': { padding: `${tv('space.0625')}` },
          '&[data-lds-icon-only="true"][data-lds-size="lg"]': { padding: `${tv('space.0875')}` },
          '&[data-lds-count="true"]': { justifyContent: 'center', paddingInline: `${tv('space.0625')}`, minWidth: 'calc(var(--b-h) * 1)' },
          '&[data-lds-count="true"][data-lds-size="sm"]': { '--b-h': tv('component.badge.count.sm') }, '&[data-lds-count="true"][data-lds-size="md"]': { '--b-h': tv('component.badge.count.md') }, '&[data-lds-count="true"][data-lds-size="lg"]': { '--b-h': tv('component.badge.count.lg') },
          /* shapes */
          '&[data-lds-shape="pill"]': { borderRadius: tv('radius.full') },
          '&[data-lds-shape="square"]': { borderRadius: tv('radius.small-medium') },
          /* variants */
          '&[data-lds-variant="subtle"]': { background: 'var(--b-bg)', borderColor: 'var(--b-bd)', color: 'var(--b-fg)' },
          '&[data-lds-variant="outline"]': { background: 'transparent', borderWidth: `${tv('border.width.medium')}`, borderColor: 'var(--b-solid)', color: 'var(--b-fg)', marginBlock: `calc(${tv('border.width')} - ${tv('border.width.medium')})` },
          '&[data-lds-variant="bold"]': { background: 'var(--b-bold, var(--b-solid))', borderColor: 'var(--b-bold, var(--b-solid))', color: tv('color.text.inverse'), '& .lds-badge-dot, & .MuiChip-icon, & .MuiChip-deleteIcon': { color: tv('color.text.inverse'), background: 'currentColor' } },
          '&[data-lds-variant="modern"]': { background: tv('elevation.surface'), borderColor: tv('color.border.bold'), color: tv('color.text.subtle'), boxShadow: tv('elevation.shadow.xs'), '& .lds-badge-dot': { width: `${tv('space.100')}`, height: `${tv('space.100')}` } },
          '&[data-lds-variant="bold"] .lds-badge-dot': { background: tv('color.text.inverse') },
        },
      },
    },

  },
};
export default styles;
