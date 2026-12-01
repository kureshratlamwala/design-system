/** form-section: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { hex, tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Form section (settings pages: title column + fields column, up to 51.75rem)
    '.lds-form-section': { display: 'grid', gridTemplateColumns: `minmax(${tv('component.form-section.label')}, ${tv('size.settings.label')}) minmax(0, 1fr)`, gap: `${tv('space.300')} ${tv('space.500')}`, padding: `${tv('space.400')} 0`, maxWidth: `${tv('size.settings.fields')}`,
      '& + &': { borderTop: `1px solid ${tv('color.border')}` }, '&[data-lds-layout="stacked"]': { gridTemplateColumns: 'minmax(0, 1fr)', gap: tv('space.200') } },
    '.lds-form-section__title': { margin: 0, font: tv('font.heading.small'), color: tv('color.text') },
    '.lds-form-section__desc': { margin: `${tv('space.050')} 0 0`, font: tv('font.body'), color: tv('color.text.subtlest') },
    '.lds-form-section__fields': { display: 'grid', gap: tv('space.250'), minWidth: 0, '&[data-lds-columns="2"]': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } },
    '.lds-form-section__actions': { gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: tv('space.150') },
    [`@container (width < ${hex('component.form-section.split')})`]: { '.lds-form-section': { gridTemplateColumns: 'minmax(0, 1fr)' }, '.lds-form-section__fields[data-lds-columns="2"]': { gridTemplateColumns: 'minmax(0, 1fr)' } },
  },
};
export default styles;
