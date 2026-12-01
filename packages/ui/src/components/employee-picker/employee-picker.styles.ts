/** employee-picker: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // Employee picker
    '.lds-picker': { display: 'flex', flexDirection: 'column', gap: tv('space.150'), minWidth: 0 },
    '.lds-picker__controls': { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: tv('space.150'), '& > :last-child': { width: `${tv('size.popover')}` } },
    '.lds-picker__filters': { display: 'flex', flexWrap: 'wrap', gap: tv('space.100') },
  },
};
export default styles;
