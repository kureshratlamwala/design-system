/** breadcrumbs: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  components: {
    MuiBreadcrumbs: { styleOverrides: {
      root: { '& .MuiBreadcrumbCollapsed-root': { margin: 0, borderRadius: tv('radius.small'), background: tv('color.background.neutral'), color: tv('color.text.subtle') } },
      ol: { gap: `${tv('space.050')}` }, separator: { margin: 0, color: tv('color.icon.subtlest') },
      li: { display: 'flex', alignItems: 'center', font: tv('font.heading.xsmall'), letterSpacing: tv('font.letter-spacing'),
        '& .lds-crumb': { display: 'inline-flex', alignItems: 'center', gap: `${tv('space.050')}`, padding: `${tv('space.025')} ${tv('space.050')}`, border: 0, borderRadius: tv('radius.small'), background: 'none', font: 'inherit', color: tv('color.text.subtlest'), cursor: 'pointer', textDecoration: 'none',
          '&:hover, &[data-lds-state="hover"]': { color: tv('color.text'), background: tv('color.background.neutral') }, '&:focus-visible, &[data-lds-state="focus"]': { outline: tv('focus.outline'), outlineOffset: `${tv('space.025')}` } },
        '& [aria-current="page"]': { padding: `${tv('space.025')} ${tv('space.050')}`, color: tv('color.text.brand') } }, } },
  },
};
export default styles;
