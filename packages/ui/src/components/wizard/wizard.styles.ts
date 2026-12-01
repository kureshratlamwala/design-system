/** wizard: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Wizard
    '.lds-wizard': { display: 'flex', flexDirection: 'column', minWidth: 0, background: tv('elevation.surface') },
    '.lds-wizard__steps': { paddingBottom: tv('space.250'), borderBottom: `1px solid ${tv('color.border')}`, '.lds-wizard[data-lds-layout="panel"] &': { padding: `${tv('space.200')} ${tv('space.300')}` } },
    '.lds-wizard__body': { flex: 1, minWidth: 0, padding: `${tv('space.300')} 0`, '.lds-wizard[data-lds-layout="panel"] &': { padding: tv('space.300'), overflow: 'auto' } },
    '.lds-wizard__foot': { display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: tv('space.200'), paddingTop: tv('space.200'), borderTop: `1px solid ${tv('color.border')}`,
      '.lds-wizard[data-lds-layout="panel"] &': { padding: `${tv('space.200')} ${tv('space.300')}` } },
    '.lds-wizard__next': { display: 'flex', justifyContent: 'flex-end' },
    '.lds-stepdots': { display: 'inline-flex', gap: `${tv('space.075')}`, '& span': { width: `${tv('space.075')}`, height: `${tv('space.075')}`, borderRadius: '50%', background: tv('color.border.bold') },
      '& span.is-done': { background: tv('color.border.information.bold') }, '& span.is-current': { background: tv('color.background.brand.bold') } },
  },
};
export default styles;
