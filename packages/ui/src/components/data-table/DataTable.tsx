import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDefaultSize } from '../../lib/density';
import {
  DataGridPremium, GridColDef, GridRowSelectionModel, GridAggregationModel, GRID_CHECKBOX_SELECTION_COL_DEF, useGridApiRef,
  GridEditInputCell, type GridRenderEditCellParams, type GridColumnGroupingModel, type GridDataSource, type GridInitialState, type GridApiPremium,
  useGridApiContext, useGridSelector, gridPaginationModelSelector, gridFilteredTopLevelRowCountSelector, GridRowParams,
} from '@mui/x-data-grid-premium';
import MuiCheckbox from '@mui/material/Checkbox';
import MuiButton from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Tooltip from '@mui/material/Tooltip';
import { cx } from '../../lib/utils';
import { formatCurrency, formatDate, formatHours, formatPercent } from '../../lib/format';
import { Pagination } from '../pagination/Pagination';
import { EmptyState } from '../empty-state/EmptyState';
import { StatusBadge } from '../badge/Badge';
import { AvatarItem } from '../avatar-item/AvatarItem';
import { Icon } from '../icon/Icon';
import { useRootPx } from '../../lib/useRootPx';
import { GRID_ICON_SLOTS, GRID_LOCALE_TEXT } from './gridConfig';
import { DataTableContext } from './DataTableTools';

export type DataColumnType = 'text' | 'number' | 'currency' | 'hours' | 'percent' | 'date' | 'status' | 'person' | 'custom';
export interface DataColumn<R> {
  field: keyof R & string | string;
  header: string;
  /** Formats and aligns the cell: numbers, currency, hours and percent right-align with tabular figures. */
  type?: DataColumnType;
  /** Width in rem (default 10). Use flex for the column that takes the remaining space. */
  width?: number;
  minWidth?: number;
  flex?: number;
  /** Pin to an edge (names and IDs left, actions right). */
  pinned?: 'left' | 'right';
  sortable?: boolean;
  /** Totals row: how to total this column (size = count). */
  total?: 'sum' | 'avg' | 'min' | 'max' | 'size';
  /** Editable in place. Edits run through onRowUpdate; undo/redo and paste follow automatically. */
  editable?: boolean;
  /** Editor: text (default), number (also for currency, hours, percent), select (with options) or date. */
  editor?: 'text' | 'number' | 'select' | 'date';
  /** Choices for editor select. */
  options?: Array<{ value: string; label: string }>;
  /** Return a message when the edited value is not allowed; the cell stays in edit with an error. */
  validate?: (value: unknown, row: R) => string | undefined;
  /** Header group above this column ("Hours" over Regular / OT / DT). Consecutive columns with the same group share one header. */
  group?: string;
  /** Start hidden (people can show it from Edit columns). */
  hidden?: boolean;
  /** false: always shown, not listed in Edit columns (names, IDs). */
  hideable?: boolean;
  /** false: not offered in Advanced filters. */
  filterable?: boolean;
  /** Header tooltip. */
  description?: string;
  /** person: second line ("Carpenter · EMP-1042"). */
  secondary?: (row: R) => string | undefined;
  /** Custom cell (type custom, or to override). */
  render?: (row: R) => React.ReactNode;
  /** Value used for sorting and totals when the field is not the value. */
  value?: (row: R) => unknown;
}

export interface DataTableProps<R extends { id?: string | number }> {
  rows: R[];
  columns: DataColumn<R>[];
  getRowId?: (row: R) => string | number;
  /** Accessible name ("Employees"). */
  label: string;
  /** Checkbox column (pinned left). */
  checkboxSelection?: boolean;
  selection?: Array<string | number>;
  onSelectionChange?: (ids: Array<string | number>) => void;
  /** standard 3.5rem rows (product) · compact 2.75rem (dense reports). */
  density?: 'standard' | 'compact';
  loading?: boolean;
  /** Shown when there are no rows. */
  empty?: { title: string; description?: string; action?: React.ReactNode };
  /** Group rows by these fields (grey group rows with a count). */
  groupBy?: string[];
  /** Totals row at the bottom (columns with total). */
  totals?: boolean;
  /** Expandable detail under a row (earnings breakdown). */
  detail?: (row: R) => React.ReactNode;
  onRowClick?: (row: R) => void;
  /** Rows per page; false shows every row. */
  pageSize?: number | false;
  pageSizeOptions?: number[];
  /** Fixed height in rem (scrolls inside, header and totals stay put). Default: grows with its rows. */
  height?: number;
  /** Toolbar row above the table (TableToolbar or FilterBar). */
  toolbar?: React.ReactNode;
  /** Noun for counts ("employees"). */
  noun?: string;
  /** Column menu with Edit columns (show, hide, reorder). Default on. */
  columnsMenu?: boolean;
  /** Drag headers to reorder columns. Default on. */
  reorderColumns?: boolean;
  /** Drag header edges to resize columns. Default on. */
  resizeColumns?: boolean;
  /** cell: edit one cell at a time (default) · row: edit a whole row, then save. */
  editMode?: 'cell' | 'row';
  /** Persist an edit; return the saved row (or throw to reject it). Without it, edits stay in the table. */
  onRowUpdate?: (row: R, previous: R) => R | Promise<R>;
  /** Spreadsheet behaviour: select ranges of cells, copy, and paste from Excel into editable columns (Premium). */
  cellSelection?: boolean;
  /** Hierarchical rows (job → cost code): the path of each row; the first column shows the tree. */
  treeData?: { getPath: (row: R) => string[]; header?: string };
  /** Rows from the server: sorting, filtering, paging and grouping run there (MUI X data source). Replaces rows. */
  dataSource?: GridDataSource;
  /** Card layout for narrow containers: the content of one card. Switches on below listBreakpoint. */
  listView?: (row: R) => React.ReactNode;
  /** Container width (rem) below which listView replaces columns. Default 40. */
  listBreakpoint?: number;
  /** Starting layout: columns, sort, filters (a saved view). */
  initialState?: GridInitialState;
}


const CbxIcon = ({ mark }: { mark?: 'check' | 'dash' }) => <span className="lds-cbx" aria-hidden>{mark && <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{mark === 'dash' ? <path d="M2.5 6h7" /> : <path d="m2.5 6.2 2.3 2.3 4.7-5" />}</svg>}</span>;
/**
 * Lumber checkbox inside the grid (same 1rem box as Checkbox). MUI X v9 hands its base checkbox the input's
 * accessible name as slotProps.htmlInput; Material's Checkbox reads slotProps.input, so the props are mapped here.
 * Indeterminate is set on the native input (not aria-checked, which must match the native state).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- MUI X base-slot props are not typed against Material's Checkbox
const GridCheckbox = React.forwardRef<HTMLButtonElement, any>(function GridCheckbox(props, ref) {
  const { label, fullWidth, slotProps, material, inputRef, autoFocus, ...rest } = props; void fullWidth; void material;
  const input = React.useRef<HTMLInputElement | null>(null);
  const { ref: htmlRef, 'aria-checked': _ariaChecked, ...html } = slotProps?.htmlInput ?? {}; void _ariaChecked;
  const setRef = (el: HTMLInputElement | null) => {
    input.current = el;
    for (const r of [inputRef, htmlRef]) { if (typeof r === 'function') r(el); else if (r && typeof r === 'object') (r as React.MutableRefObject<HTMLInputElement | null>).current = el; }
  };
  useEffect(() => { if (input.current) input.current.indeterminate = !!rest.indeterminate; });
  useEffect(() => { if (autoFocus) input.current?.focus({ preventScroll: true }); }, [autoFocus]);
  const box = <MuiCheckbox ref={ref} {...rest} slotProps={{ input: { ...html, 'aria-label': label ? undefined : html['aria-label'], ref: setRef } as never }}
    icon={<CbxIcon />} checkedIcon={<CbxIcon mark="check" />} indeterminateIcon={<CbxIcon mark="dash" />} disableRipple />;
  // MUI X passes a label in its panels (Edit columns, "Show all"): render it as a Lumber checkbox row.
  return label ? <FormControlLabel control={box} label={label} className="lds-cb lds-grid-cb" /> : box;
});
/** MUI X panel buttons ("Add rule", "Reset") on the Lumber hierarchy: contained = primary, outlined = secondary, text = tertiary. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- MUI X base-slot props are not typed against Material's Button
const GridButton = React.forwardRef<HTMLButtonElement, any>(function GridButton({ variant, color, size, material, ...rest }, ref) {
  void color; void size; void material;
  const hierarchy = variant === 'contained' ? 'primary' : variant === 'outlined' ? 'secondary-gray' : 'tertiary-gray';
  return <MuiButton ref={ref} {...rest} variant={variant ?? 'text'} color={hierarchy === 'primary' ? 'primary' : 'secondary'} size="small" disableElevation disableRipple
    className={cx('lds-btn', rest.className)} data-lds-hierarchy={hierarchy} data-lds-size="sm" />;
});
/** Edit cell that shows the column's validation message under the field. */
function EditCellWithError(params: GridRenderEditCellParams) {
  const msg = typeof params.error === 'string' ? params.error : undefined;
  return <Tooltip title={msg ?? ''} open={!!msg} placement="bottom-start" arrow><span style={{ display: 'flex', width: '100%', height: '100%' }}><GridEditInputCell {...params} /></span></Tooltip>;
}
/** Lumber pagination in the grid footer. */
function GridPager({ noun, options }: { noun?: string; options: number[] }) {
  const api = useGridApiContext(); const model = useGridSelector(api, gridPaginationModelSelector); const total = useGridSelector(api, gridFilteredTopLevelRowCountSelector);
  return <div style={{ width: '100%' }}><Pagination page={model.page + 1} pageSize={model.pageSize} total={total} noun={noun} pageSizeOptions={options}
    onPageChange={p => api.current.setPage(p - 1)} onPageSizeChange={s => api.current.setPageSize(s)} /></div>;
}

const NUMERIC: DataColumnType[] = ['number', 'currency', 'hours', 'percent'];
const fmt = (t: DataColumnType | undefined, v: unknown) => {
  if (v == null || v === '') return '—';
  if (t === 'currency') return formatCurrency(Number(v), 'USD', { cents: true });
  if (t === 'hours') return formatHours(Number(v));
  if (t === 'percent') return formatPercent(Number(v));
  if (t === 'number') return Number(v).toLocaleString('en-US');
  if (t === 'date') return formatDate(String(v), { year: true });
  return String(v);
};

/**
 * Data table (MUI X DataGridPremium): sorting, resizing, pinned columns, selection, grouping, totals, detail rows and pagination,
 * styled to the product table (3.5rem rows, slate borders, #f5f8ff hover and selection).
 */
export function DataTable<R extends { id?: string | number }>({ rows, columns, getRowId, label, checkboxSelection, selection, onSelectionChange, density: densityProp, loading, empty,
  groupBy, totals, detail, onRowClick, pageSize = 25, pageSizeOptions = [10, 25, 50, 100], height, toolbar, noun,
  columnsMenu = true, reorderColumns = true, resizeColumns = true, editMode = 'cell', onRowUpdate, cellSelection, treeData, dataSource, listView, listBreakpoint = 40, initialState }: DataTableProps<R>) {
  const density = useDefaultSize<'standard' | 'compact'>(densityProp, 'standard', 'compact');
  const rem = useRootPx();
  const apiRef = useGridApiRef();
  const wrap = useRef<HTMLDivElement>(null); const [narrow, setNarrow] = useState(false);
  useEffect(() => { if (!listView || !wrap.current) return; const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < listBreakpoint * rem)); ro.observe(wrap.current); return () => ro.disconnect(); }, [listView, listBreakpoint, rem]);
  const cols = useMemo<GridColDef[]>(() => columns.map(c => {
    const numeric = NUMERIC.includes(c.type ?? 'text');
    const base: GridColDef = {
      field: c.field, headerName: c.header, description: c.description, sortable: c.sortable ?? true,
      width: c.flex ? undefined : (c.width ?? 10) * rem, minWidth: (c.minWidth ?? 5) * rem, flex: c.flex,
      type: numeric ? 'number' : c.type === 'date' ? 'string' : 'string', align: numeric ? 'right' : 'left', headerAlign: numeric ? 'right' : 'left',
      valueGetter: c.value ? ((_v: unknown, row: R) => c.value!(row)) as never : undefined,
      // The totals row has no value for columns without a total: blank there, "—" only for real rows with no value.
      valueFormatter: ((v: unknown, row: Record<string, unknown> | undefined) => (v == null && (!row || !Object.prototype.hasOwnProperty.call(row, c.field)) ? '' : fmt(c.type, v))) as never,
      cellClassName: cx(numeric && 'lds-cell--num'),
      editable: !!c.editable, hideable: c.hideable ?? !c.pinned, filterable: c.filterable ?? true,
    };
    if (c.editor === 'select' || (c.options && c.editable)) Object.assign(base, { type: 'singleSelect', valueOptions: c.options ?? [], getOptionValue: (o: { value: string }) => o.value, getOptionLabel: (o: { label: string }) => o.label,
      valueFormatter: (v: unknown) => c.options?.find(o => o.value === v)?.label ?? fmt(c.type, v) });
    if (c.editor === 'number') base.type = 'number';
    if (c.editor === 'date') Object.assign(base, { type: 'date', valueGetter: (v: unknown) => (v ? new Date(String(v)) : null), valueFormatter: (v: unknown) => (v ? fmt('date', (v as Date).toISOString().slice(0, 10)) : '—') });
    if (c.validate) { base.preProcessEditCellProps = ((p: { props: { value: unknown }; row: unknown }) => ({ ...p.props, error: c.validate!(p.props.value, p.row as R) || false })) as never;
      if (c.editor !== 'select') base.renderEditCell = p => <EditCellWithError {...p} />; }
    if (c.render) base.renderCell = p => p.rowNode.type === 'group' || p.id === 'auto-generated-group-footer-root' || (p.row as { __agg?: boolean }).__agg ? p.formattedValue as React.ReactNode : c.render!(p.row as R);
    else if (c.type === 'status') base.renderCell = p => p.value ? <StatusBadge status={p.value as never} size="sm" /> : null;
    else if (c.type === 'person') base.renderCell = p => p.value ? <AvatarItem primaryText={String(p.value)} secondaryText={p.row && c.secondary ? c.secondary(p.row as R) : undefined} size="sm" /> : null;
    return base;
  }), [columns, rem]);
  const pinned = useMemo(() => ({
    left: [...(checkboxSelection ? [GRID_CHECKBOX_SELECTION_COL_DEF.field] : []), ...columns.filter(c => c.pinned === 'left').map(c => c.field)],
    right: columns.filter(c => c.pinned === 'right').map(c => c.field),
  }), [columns, checkboxSelection]);
  const aggregation = useMemo<GridAggregationModel>(() => (totals ? Object.fromEntries(columns.filter(c => c.total).map(c => [c.field, c.total!])) : {}), [columns, totals]);
  const columnGroups = useMemo<GridColumnGroupingModel>(() => {
    const out: GridColumnGroupingModel = [];
    columns.forEach(c => { if (!c.group) return; const last = out[out.length - 1] as { groupId: string; children: Array<{ field: string }> } | undefined;
      if (last && last.groupId === c.group && columns[columns.indexOf(c) - 1]?.group === c.group) last.children.push({ field: c.field });
      else out.push({ groupId: c.group, headerName: c.group, headerAlign: 'center', children: [{ field: c.field }] }); });
    return out;
  }, [columns]);
  const hidden = columns.filter(c => c.hidden).map(c => c.field);
  const gridInitial: GridInitialState = {
    ...(pageSize !== false ? { pagination: { paginationModel: { pageSize, page: 0 } } } : {}),
    ...(hidden.length ? { columns: { columnVisibilityModel: Object.fromEntries(hidden.map(f => [f, false])) } } : {}),
    ...initialState,
  };
  const sel: GridRowSelectionModel | undefined = selection ? { type: 'include', ids: new Set(selection) } : undefined;
  const rowH = (density === 'compact' ? 2.75 : 3.5) * rem;
  const Empty = () => <EmptyState title={empty?.title ?? 'Nothing to show'} description={empty?.description} action={empty?.action} live={false} />;

  return (
    <DataTableContext.Provider value={apiRef as React.MutableRefObject<GridApiPremium | null>}>
    <div ref={wrap} className={cx('lds-table', toolbar ? 'has-toolbar' : undefined)} style={height ? { height: `${height}rem` } : undefined}>
      {toolbar}
      <DataGridPremium apiRef={apiRef}
        {...(dataSource ? { dataSource } : { rows })} columns={cols} getRowId={getRowId as never} aria-label={label} loading={loading}
        checkboxSelection={checkboxSelection} disableRowSelectionOnClick rowSelectionModel={sel}
        onRowSelectionModelChange={m => onSelectionChange?.(m.type === 'include' ? [...m.ids] : rows.map(r => (getRowId ? getRowId(r) : r.id!)).filter(id => !m.ids.has(id)))}
        rowHeight={rowH} columnHeaderHeight={3.5 * rem} autoHeight={!height}
        pinnedColumns={pinned} rowGroupingModel={groupBy ?? []} aggregationModel={aggregation} getAggregationPosition={groupNode => (groupNode.depth === -1 ? 'footer' : null)}
        groupingColDef={{ headerName: treeData?.header ?? 'Group', width: 16 * rem }} defaultGroupingExpansionDepth={-1}
        getDetailPanelContent={detail ? (p: GridRowParams) => <div className="lds-table__detail">{detail(p.row as R)}</div> : undefined} getDetailPanelHeight={() => 'auto'}
        onRowClick={onRowClick ? p => onRowClick(p.row as R) : undefined}
        pagination={pageSize !== false} initialState={gridInitial}
        columnGroupingModel={columnGroups.length ? columnGroups : undefined} disableColumnReorder={!reorderColumns} disableColumnResize={!resizeColumns}
        editMode={editMode} processRowUpdate={(n, o) => (onRowUpdate ? onRowUpdate(n as R, o as R) : n)} onProcessRowUpdateError={() => undefined}
        cellSelection={cellSelection} treeData={!!treeData} getTreeDataPath={treeData ? (r => treeData.getPath(r as R)) : undefined}
        listView={!!listView && narrow} listViewColumn={listView ? { field: '__list', renderCell: (p: { row: unknown }) => listView(p.row as R) } : undefined}
        localeText={GRID_LOCALE_TEXT}
        pageSizeOptions={pageSize !== false ? pageSizeOptions : undefined} hideFooter={pageSize === false && !totals} hideFooterRowCount
        slots={{ ...GRID_ICON_SLOTS, baseCheckbox: GridCheckbox as never, baseButton: GridButton as never, pagination: pageSize !== false ? (() => <GridPager noun={noun} options={pageSizeOptions} />) as never : null as never,
          noRowsOverlay: Empty as never, noResultsOverlay: Empty as never, }}
        slotProps={{ loadingOverlay: { variant: 'skeleton', noRowsVariant: 'skeleton' } }}
        disableColumnSelector={!columnsMenu} disableAggregation={!totals} disableRowGrouping={!groupBy?.length}
      />
    </div>
    </DataTableContext.Provider>
  );
}
