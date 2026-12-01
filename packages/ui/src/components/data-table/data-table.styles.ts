/** data-table: theme styles. Merged into createLumberTheme() through the generated index. Tokens only. */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    // ================= Organisms: data and overlays =================
    // Data table card (DataGridPremium inside): white, slate border, 0.75rem radius; toolbar row on top
    '.lds-table': { display: 'flex', flexDirection: 'column', minWidth: 0, background: tv('elevation.surface'), border: `1px solid ${tv('color.border.bold')}`, borderRadius: tv('radius.large'), boxShadow: tv('elevation.shadow.xs'), overflow: 'hidden',
      '& > .lds-tbar, & > .lds-filterbar': { flex: 'none' }, '& > .lds-filterbar': { padding: tv('space.150'), borderBottom: `1px solid ${tv('color.border.bold')}` } },
    '.lds-table__detail': { padding: `${tv('space.250')} ${tv('space.300')} ${tv('space.300')}`, background: tv('color.background.neutral.subtle'), font: tv('font.body'), color: tv('color.text.subtle') },
  },
  components: {
    /* ================= Organisms: data and overlays ================= */
    MuiDataGrid: {
      styleOverrides: {
        root: { border: 0, borderRadius: 0, font: tv('font.body'), letterSpacing: tv('font.letter-spacing'), color: tv('color.text.subtle'),
          '--DataGrid-rowBorderColor': tv('color.border.bold'), '--DataGrid-containerBackground': tv('color.background.neutral.subtle'), '--DataGrid-pinnedBackground': tv('elevation.surface'),
          '& .MuiDataGrid-withBorderColor': { borderColor: tv('color.border.bold') },
          // Tint for MUI X's own pinned-column scroll shadow (see cellEmpty below): slate instead of black.
          '& .MuiDataGrid-scrollShadow': { '--color': '17, 25, 39', '--opacity': '0.2', '--length': tv('space.100') },
          // Product header: #f8fafc across the header row, pinned header cells and the scrollbar/filler gaps (v9 ignores containerBackground here).
          '& .MuiDataGrid-columnHeaders .MuiDataGrid-row--borderBottom, & .MuiDataGrid-columnHeader, & .MuiDataGrid-columnHeaders .MuiDataGrid-filler, & .MuiDataGrid-scrollbarFiller--header': { background: tv('color.background.neutral.subtle') } },
        columnHeader: { padding: `0 ${tv('space.150')}`, '&:focus, &:focus-within': { outline: 'none' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
          '&.MuiDataGrid-columnHeader--sorted .MuiDataGrid-columnHeaderTitle': { color: tv('color.text') }, '&.MuiDataGrid-columnHeader--sorted .MuiDataGrid-iconButtonContainer': { color: tv('color.icon.brand') } },
        columnHeaderTitle: { font: tv('font.heading.xsmall'), color: tv('color.text.subtlest') },
        aggregationColumnHeaderLabel: { display: 'none' },
        cell: { padding: `0 ${tv('space.150')}`, display: 'flex', alignItems: 'center', '&:focus, &:focus-within': { outline: 'none' }, '&:focus-visible': { outline: tv('focus.outline'), outlineOffset: `calc(${tv('space.025')} * -1)` },
          '&.lds-cell--num': { justifyContent: 'flex-end', fontVariantNumeric: 'tabular-nums' } },
        row: { '&:hover, &.Mui-hovered': { background: tv('color.background.brand.subtlest') }, '&.Mui-selected, &.Mui-selected:hover': { background: tv('color.background.brand.subtlest') },
          '&:has(.MuiDataGrid-groupingCriteriaCell)': { background: tv('color.background.neutral'), fontWeight: tv('font.weight.semibold'), color: tv('color.text') } },
        'pinnedRows--bottom': { '& .MuiDataGrid-row, & .MuiDataGrid-cell': { background: tv('color.background.neutral.hovered'), fontWeight: tv('font.weight.semibold'), color: tv('color.text') } },
        // Pinned columns use MUI X's own scroll shadow (pinnedColumnsSectionSeparator, default border-and-shadow): one element at the pinned
        // edge that only appears once the grid is scrolled away from the start. We only tint it to slate.
        // The empty filler cell after the last column must not take cell padding: 1.5rem there made every grid scroll sideways
        // by 24px that MUI X does not know about (no scroll shadow, a stray scrollbar).
        cellEmpty: { padding: 0 },
        // Totals row: MUI X colours footer cells primary; ours are the row's dark text.
        footerCell: { color: 'inherit', fontWeight: tv('font.weight.semibold') },
        // Number editors without the browser's spinner arrows; invalid edits get the error border.
        editInputCell: { font: tv('font.body'), '& input': { padding: `0 ${tv('space.150')}`, textAlign: 'inherit', MozAppearance: 'textfield', '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': { WebkitAppearance: 'none', margin: 0 } },
          '&.Mui-error': { boxShadow: `inset 0 0 0 ${tv('border.width.selected')} ${tv('color.border.danger.bold')}` } },
        // MUI X panels (Edit columns, Advanced filters): Lumber spacing for the column list.
        columnsManagementRow: { '& .lds-grid-cb': { margin: 0, gap: tv('space.100') } },
        // The last column's resize handle hung 5px past the content and made the grid scroll by that much.
        'columnHeader--last': { '& .MuiDataGrid-columnSeparator': { display: 'none' } },
        footerContainer: { borderTop: `1px solid ${tv('color.border.bold')}`, minHeight: 0 },
        overlay: { background: tv('elevation.surface') },
        detailPanel: { background: tv('color.background.neutral.subtle') },
        columnSeparator: { color: tv('color.border.bold') },
      },
    },
  },
};
export default styles;
