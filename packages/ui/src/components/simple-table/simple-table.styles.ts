/** simple-table: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv, look } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    '.lds-stable__empty': { color: tv('color.text.subtlest') },
    // Simple table (MUI Table): the DataTable look without the grid.
    '.lds-stable': { border: `1px solid ${tv('color.border')}`, borderRadius: tv('radius.large'), overflow: 'hidden', background: tv('elevation.surface'),
      '& .MuiTableCell-root': { font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'), borderBottom: `1px solid ${tv('color.border')}`, padding: `${tv('space.150')} ${tv('space.200')}`, fontVariantNumeric: 'tabular-nums' },
      '&[data-lds-size="sm"] .MuiTableCell-root': { padding: `${tv('space.100')} ${tv('space.150')}` },
      '& .MuiTableHead-root .MuiTableCell-root': { background: tv('color.background.neutral.subtle'), font: tv('font.heading.xsmall'), color: tv('color.text.subtlest') },
      '& .MuiTableBody-root .MuiTableRow-root:last-of-type .MuiTableCell-root': { borderBottom: 0 },
      '& .MuiTableFooter-root .MuiTableCell-root': { background: tv('color.background.neutral.hovered'), font: tv('font.body.medium'), fontWeight: tv('font.weight.semibold'), color: tv('color.text'), borderBottom: 0, borderTop: `1px solid ${tv('color.border')}` } },
  },
};
export default styles;
