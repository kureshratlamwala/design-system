/** data-table: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, TreeDemo, TableDemo } from '../../../../../apps/docs/src/demo/data';

const dataTable: DocModel = {
  id: 'data-table', wide: true, name: 'Data table', level: 'organism', component: 'DataTable', exports: ['DataTable', 'DataColumn'], api: ['DataTableProps', 'DataColumn'],
  description: 'Every table with real data, on MUI X DataGrid Premium: sorting, resizing and reordering, Edit columns, advanced filters and saved views, Excel export, editing with undo, spreadsheet selection, column groups, pinned columns, selection, grouping, totals, tree data, expandable rows, list view and pagination.',
  mui: 'MUI X DataGridPremium', figma: { page: 'Tables', node: '214:0' },
  defaults: { few: true },
  render: p => <TableDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ few: _f, wideCols: _w, tools: _t, editable: _ed, groups: _g, cellSel, views: _v, list: _l, selectable, totals, grouped, paged, detail, toolbar, empty: _e, height, ...r }) => ({ label: 'Employees', rows: '{employees}', columns: '{columns}', ...r,
    cellSelection: cellSel || undefined, checkboxSelection: selectable || undefined, selection: selectable ? '{selected}' : undefined, onSelectionChange: selectable ? '{setSelected}' : undefined, totals: totals || undefined,
    groupBy: grouped ? '{["group"]}' : undefined, pageSize: paged ? '{10}' : '{false}', detail: detail ? '{row => <DetailList … />}' : undefined, toolbar: toolbar ? '{<TableToolbar … />}' : undefined, height: height ? `{${height}}` : undefined }),
  matrices: [
    { id: 'features', title: 'Features', description: 'Each row is the real DataGrid Premium with one feature on.', rows: { prop: 'feature', label: 'Feature', options: [
      { value: 'plain', label: 'Rows', description: 'Person cells, status, right-aligned hours and money.', code: 'columns={[{ field, header, type }]}' },
      { value: 'select', label: 'Selection + toolbar', description: 'Checkbox column pinned left; the toolbar turns into the bulk bar.', props: { selectable: true, toolbar: true }, code: 'checkboxSelection toolbar={<TableToolbar … />}' },
      { value: 'totals', label: 'Totals', description: 'Grey totals row fixed at the bottom.', props: { totals: true }, code: 'totals  (column.total: "sum")' },
      { value: 'group', label: 'Grouping', description: 'Grey group rows with a count.', props: { grouped: true, totals: true }, code: 'groupBy={["group"]}' },
      { value: 'detail', label: 'Expandable rows', description: 'Detail under a row (earnings breakdown).', props: { detail: true }, code: 'detail={row => …}' },
      { value: 'tools', label: 'Edit columns, filters, export', description: 'Toolbar parts that drive the grid: Advanced filters (rules), Edit columns (show, hide, reorder), Export (Excel, CSV, print). Resize and reorder are on for every table.', props: { tools: true }, code: 'toolbar={<TableToolbar end={<><DataTableFiltersButton /><DataTableColumnsButton /><DataTableExportMenu /></>} />}' },
      { value: 'edit', label: 'Editing + undo', description: 'Double-click or type to edit Status, Regular and Overtime. Invalid hours stay in edit with an error. Ctrl+Z undoes.', props: { editable: true, tools: true, totals: true }, code: 'columns={[{ field: "hours", editable: true, editor: "number", validate }]} onRowUpdate={save}' },
      { value: 'groups', label: 'Column groups', description: 'One "Hours" header over Regular and Overtime.', props: { groups: true }, code: 'columns={[{ field: "hours", group: "Hours" }, { field: "ot", group: "Hours" }]}' },
      { value: 'cells', label: 'Spreadsheet selection', description: 'Drag across cells to select a range; Ctrl+C copies, Ctrl+V pastes into editable cells (Premium).', props: { cellSel: true, editable: true }, code: 'cellSelection' },
      { value: 'views', label: 'Saved views', description: 'Restore columns, sort and filters in one step; Save view stores the current layout.', props: { tools: true, views: true }, code: '<DataTableViews views={views} onSave={save} />' },
      { value: 'list', label: 'List view', description: 'Below listBreakpoint (here forced) rows become cards for narrow containers (Pro).', props: { list: true }, code: 'listView={row => <AvatarItem … />}' },
      { value: 'scroll', label: 'Pinned column + scroll', description: 'More columns than fit: scroll sideways and a shadow appears at the pinned Employee column (MUI X, only while scrolled).', props: { wideCols: true }, code: 'columns={[{ field: "name", pinned: "left" }, …]}' },
      { value: 'empty', label: 'Empty', description: 'EmptyState inside the table.', props: { empty: true }, code: 'empty={{ title, description }}' },
    ] }, cols: { kind: 'state', states: ['default'] } },
  ],
  sizes: { prop: 'density', options: [{ value: 'standard', label: 'standard', description: '3.5rem rows (product).' }, { value: 'compact', label: 'compact', description: '2.75rem rows: dense reports.' }], measure: [{ label: 'Row', prop: 'height', target: '.MuiDataGrid-row' }, { label: 'Header', prop: 'height', target: '.MuiDataGrid-columnHeader' }] },
  configurations: { title: 'Paging, height and tree', items: [
    { label: 'Tree data', description: 'Jobs with their cost codes: rows nest by path (Pro).', props: {}, render: () => <TreeDemo />, code: 'treeData={{ getPath: row => row.path, header: "Job / cost code" }}' },
    { label: 'Pagination', description: 'Lumber Pagination in the footer.', props: { few: false, paged: true } },
    { label: 'Fixed height', description: 'Scrolls inside; header and pinned columns stay put.', props: { few: false, height: 24, totals: true } },
  ] },
  playground: [{ kind: 'toggle', prop: 'selectable', label: 'Selection' }, { kind: 'toggle', prop: 'toolbar', label: 'Toolbar' }, { kind: 'toggle', prop: 'totals', label: 'Totals' }, { kind: 'toggle', prop: 'grouped', label: 'Group by pay group' },
    { kind: 'toggle', prop: 'detail', label: 'Expandable rows' }, { kind: 'toggle', prop: 'paged', label: 'Pagination' }, sel('density', 'Density', [{ value: 'standard', label: 'Standard' }, { value: 'compact', label: 'Compact' }]), { kind: 'toggle', prop: 'loading', label: 'Loading' }, { kind: 'toggle', prop: 'empty', label: 'Empty' }],
  usage: {
    anatomy: [['Card', 'Slate border, 0.75rem radius'], ['Toolbar', 'Optional TableToolbar or FilterBar'], ['Header', '3.5rem, grey, 0.875rem/600'], ['Rows', '3.5rem; #f5f8ff hover and selection'], ['Totals', 'Grey row at the bottom'], ['Pagination', 'Lumber Pagination']],
    when: ['Any list of records people sort, select or compare'], whenNot: ['Two or three facts: use DetailList', 'A short static list: use a list'],
    dos: ['Pin the name column', 'Use column types so numbers align right', 'Total money and hours columns'], donts: ["Don't build tables with <table> markup in product code", "Don't put more than one primary action per row"],
    accessibility: ['role="grid" with keyboard navigation (arrows, Home/End, Space to select)', 'Sort state is announced; the table has an accessible name (label)'] },
  conflicts: [{ item: 'Header', figma: 'White header, 0.75rem/500', product: 'Grey #f8fafc header, 0.875rem/600', kept: 'Product' }],
};
dataTable.render = p => { const f = String(p.feature ?? ''); const extra = (dataTable.matrices[0].rows.options.find(o => o.value === f)?.props) || {}; return <TableDemo key={JSON.stringify(p)} {...p} {...extra} />; };
export default dataTable;
