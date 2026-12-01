/** banner: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // ---------------- Feedback and display molecules (values: RECONCILIATION / v1.2) ----------------
    // Banner: page-level notice in a white card with a tinted icon halo
    '.lds-banner': { display: 'flex', alignItems: 'flex-start', gap: tv('space.150'), padding: tv('space.200'), border: '1px solid', borderRadius: tv('radius.large'), background: tv('elevation.surface'), font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'), boxShadow: tv('elevation.shadow.xs'),
      '&[data-lds-appearance="information"]': { borderColor: tv('color.border.information'), '--ban-bg': tv('color.background.information'), '--ban-fg': tv('color.icon.information') },
      '&[data-lds-appearance="success"]': { borderColor: tv('color.border.success'), '--ban-bg': tv('color.background.success'), '--ban-fg': tv('color.icon.success') },
      '&[data-lds-appearance="warning"]': { borderColor: tv('color.border.warning'), '--ban-bg': tv('color.background.warning'), '--ban-fg': tv('color.icon.warning') },
      '&[data-lds-appearance="error"]': { borderColor: tv('color.border.danger'), '--ban-bg': tv('color.background.danger'), '--ban-fg': tv('color.icon.danger') },
      '&[data-lds-appearance="neutral"]': { borderColor: tv('color.border'), '--ban-bg': tv('color.background.neutral'), '--ban-fg': tv('color.icon.subtle') } },
    '.lds-banner__icon': { display: 'grid', placeItems: 'center', width: `${tv('size.control')}`, height: `${tv('size.control')}`, flex: 'none', margin: `calc(${tv('space.075')} * -1) 0`, borderRadius: '50%', background: 'var(--ban-bg)', color: 'var(--ban-fg)', boxShadow: `0 0 0 ${tv('space.075')} var(--ban-bg)` },
    '.lds-banner__body': { flex: 1, minWidth: 0, alignSelf: 'center' },
    '.lds-banner__title': { fontWeight: tv('font.weight.semibold'), color: tv('color.text') },
    '.lds-banner__title + .lds-banner__text': { marginTop: `${tv('space.025')}` },
    '.lds-banner__actions': { display: 'flex', alignItems: 'center', gap: tv('space.100'), alignSelf: 'center', flex: 'none' },
    '.lds-carousel': { display: 'flex', flexDirection: 'column', gap: tv('space.100') },
    '.lds-carousel__viewport': { overflow: 'hidden' },
    '.lds-carousel__track': { display: 'flex', gap: tv('space.150'), transition: `transform ${tv('motion.duration.slower')} ${tv('motion.easing.standard')}`, '@media (prefers-reduced-motion: reduce)': { transition: 'none' } },
    '.lds-carousel__slide': { flex: `0 0 ${tv('component.carousel.slide')}`, minWidth: 0, transition: `opacity ${tv('motion.duration.medium')}`, // Dimmed enough to read as "next", not so much that its text drops under 4.5:1.
      '&:not(.is-active)': { opacity: 0.8, cursor: 'pointer' } },
    '.lds-carousel__nav': { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: tv('space.100'), font: tv('font.body.small'), color: tv('color.text.subtle'), fontVariantNumeric: 'tabular-nums' },
  },
};
export default styles;
