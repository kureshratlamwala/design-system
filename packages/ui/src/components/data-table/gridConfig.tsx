import React from 'react';
import type { GridLocaleText } from '@mui/x-data-grid-premium';
import { Icon, type IconName } from '../icon/Icon';

/** One Lumber icon per MUI X slot, so no Material icon ever renders inside a table. */
const I = (name: IconName, size = 16) => function LumberGridIcon(p: { className?: string; fontSize?: string }) { return <Icon name={name} size={size} className={p.className} />; };
export const GRID_ICON_SLOTS = {
  columnMenuIcon: I('dots-vertical'), openFilterButtonIcon: I('filter-funnel-01'), columnFilteredIcon: I('filter-funnel-01', 14), columnSelectorIcon: I('columns-03'),
  columnUnsortedIcon: I('switch-vertical-01', 14), columnSortedAscendingIcon: I('arrow-up', 14), columnSortedDescendingIcon: I('arrow-down', 14),
  densityCompactIcon: I('align-justify'), densityStandardIcon: I('menu-01'), densityComfortableIcon: I('rows-01'), exportIcon: I('download-01'), moreActionsIcon: I('dots-vertical'),
  treeDataExpandIcon: I('chevron-right'), treeDataCollapseIcon: I('chevron-down'), groupingCriteriaExpandIcon: I('chevron-right'), groupingCriteriaCollapseIcon: I('chevron-down'),
  detailPanelExpandIcon: I('chevron-right'), detailPanelCollapseIcon: I('chevron-down'), filterPanelAddIcon: I('plus'), filterPanelDeleteIcon: I('x'), filterPanelRemoveAllIcon: I('trash-01'),
  rowReorderIcon: I('dots-grid'), columnReorderIcon: I('dots-grid'), quickFilterIcon: I('search-lg'), quickFilterClearIcon: I('x'), columnMenuHideIcon: I('eye-off'),
  columnMenuSortAscendingIcon: I('arrow-up'), columnMenuSortDescendingIcon: I('arrow-down'), columnMenuUnsortIcon: I('switch-vertical-01'), columnMenuFilterIcon: I('filter-funnel-01'),
  columnMenuManageColumnsIcon: I('columns-03'), columnMenuClearIcon: I('x'), columnMenuPinLeftIcon: I('pin-01'), columnMenuPinRightIcon: I('pin-01'),
  columnMenuGroupIcon: I('layers-two-01'), columnMenuUngroupIcon: I('layers-two-01'), columnMenuAggregationIcon: I('calculator'), menuItemCheckIcon: I('check'),
  undoIcon: I('flip-backward'), redoIcon: I('flip-forward'), loadIcon: I('refresh-cw-01'), booleanCellTrueIcon: I('check'), booleanCellFalseIcon: I('minus'),
  longTextCellExpandIcon: I('maximize-02'), longTextCellCollapseIcon: I('minimize-02'), collapsibleIcon: I('chevron-down'), sidebarCloseIcon: I('x'),
} as const;

/** Product wording for the grid's own menus and panels (MUI's defaults otherwise). */
export const GRID_LOCALE_TEXT: Partial<GridLocaleText> = {
  noRowsLabel: 'Nothing to show', noResultsOverlayLabel: 'No results match',
  toolbarColumns: 'Edit columns', columnMenuManageColumns: 'Edit columns', columnsManagementSearchTitle: 'Search columns', columnsManagementShowHideAllText: 'Show all',
  columnsManagementReset: 'Reset', columnMenuHideColumn: 'Hide column', columnMenuLabel: 'Column options', columnMenuFilter: 'Filter', columnMenuSortAsc: 'Sort ascending', columnMenuSortDesc: 'Sort descending', columnMenuUnsort: 'Clear sort',
  toolbarFilters: 'Advanced filters', filterPanelAddFilter: 'Add rule', filterPanelRemoveAll: 'Remove all rules', filterPanelDeleteIconLabel: 'Remove rule', filterPanelColumn: 'Column', filterPanelOperator: 'Condition', filterPanelInputLabel: 'Value', filterPanelInputPlaceholder: 'Enter a value',
  filterPanelOperatorAnd: 'All rules (and)', filterPanelOperatorOr: 'Any rule (or)',
  toolbarExport: 'Export', toolbarExportCSV: 'Download CSV', toolbarExportExcel: 'Download Excel', toolbarExportPrint: 'Print',
  pinToLeft: 'Pin to left', pinToRight: 'Pin to right', unpin: 'Unpin', groupColumn: name => `Group by ${name}`, unGroupColumn: name => `Stop grouping by ${name}`,
  aggregationMenuItemHeader: 'Total', aggregationFunctionLabelSum: 'Sum', aggregationFunctionLabelAvg: 'Average', aggregationFunctionLabelMin: 'Lowest', aggregationFunctionLabelMax: 'Highest', aggregationFunctionLabelSize: 'Count',
  footerRowSelected: count => `${count.toLocaleString('en-US')} selected`,
};
