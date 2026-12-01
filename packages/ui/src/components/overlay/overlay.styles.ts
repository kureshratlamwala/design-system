/** overlay: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Overlay (scrim). Contained: covers its positioned parent (docs stages, a busy card).
    '.lds-overlay': { zIndex: tv('layer.blanket') },
    '.lds-overlay.is-contained': { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: tv('color.blanket'), borderRadius: 'inherit', zIndex: 0 },
    // Docs: modal and panel demos sit on a stage that their scrim covers.
    '.lds-inline-stage': { position: 'relative', display: 'flex', justifyContent: 'center', padding: tv('space.200'), borderRadius: tv('radius.large'), background: tv('color.background.neutral.subtle'), '& > .MuiDialog-root, & > .MuiDrawer-root': { position: 'relative', zIndex: 1 }, '& > .MuiDialog-root': { flex: 1, minWidth: 0 } },
    '.lds-inline-stage.is-fill': { position: 'absolute', inset: 0, padding: 0, overflow: 'hidden', background: 'transparent', pointerEvents: 'none', '& .lds-overlay, & .MuiDrawer-paper': { pointerEvents: 'auto' }, '& > .MuiDrawer-root': { position: 'static' } },
  },
  components: {
    MuiBackdrop: { styleOverrides: { root: { '&:not(.MuiBackdrop-invisible)': { background: tv('color.blanket') } } } },
  },
};
export default styles;
