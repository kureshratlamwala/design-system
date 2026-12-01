import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });

/* ---------------------------------------------------------------- Data table */
interface Emp { id: string; name: string; trade: string; group: string; status: string; hours: number; ot: number; gross: number; union: string; dept: string }
const FIRST = ['Olivia', 'Phoenix', 'Lana', 'Demi', 'Candice', 'Natali', 'Drew', 'Orlando', 'Andi', 'Kate'];
const LAST = ['Rhye', 'Baker', 'Steiner', 'Wilkinson', 'Wu', 'Craig'];
const TRADES = ['Carpenter', 'Laborer', 'Operator', 'Electrician'];
const GROUPS = ['Weekly field crew', 'Biweekly office'];
const STAT = ['approved', 'in-review', 'draft', 'failed'];
const ROWS: Emp[] = Array.from({ length: 30 }, (_, i) => {
  const hours = 32 + ((i * 7) % 9); const ot = (i * 3) % 7; const rate = 38 + (i % 5) * 4.25;
  return { union: ['Carpenters Local 22', 'Laborers Local 300', 'IBEW Local 6', 'Non-union'][i % 4], dept: ['Carpentry', 'Concrete', 'Electrical', 'Site management'][(i * 3) % 4], id: `EMP-${1040 + i}`, name: `${FIRST[i % 10]} ${LAST[i % 6]}`, trade: TRADES[i % 4], group: GROUPS[i % 2], status: STAT[(i * 5) % 4], hours, ot, gross: Math.round((hours * rate + ot * rate * 1.5) * 100) / 100 };
});
const COLS: UI.DataColumn<Emp>[] = [
  { field: 'name', header: 'Employee', type: 'person', width: 16, pinned: 'left', secondary: r => `${r.trade} · ${r.id}` },
  { field: 'group', header: 'Pay group', width: 12 },
  { field: 'status', header: 'Status', type: 'status', width: 9 },
  { field: 'hours', header: 'Regular', type: 'hours', width: 9.5, total: 'sum' },
  { field: 'ot', header: 'Overtime', type: 'hours', width: 9.5, total: 'sum' },
  { field: 'gross', header: 'Gross pay', type: 'currency', width: 10, total: 'sum', flex: 1 },
];
// Enough columns to scroll sideways: the pinned Employee column stays and MUI X's scroll shadow appears once scrolled.
const WIDE_COLS: UI.DataColumn<Emp>[] = [COLS[0], COLS[1], { field: 'trade', header: 'Trade', width: 10 }, COLS[2], COLS[3], COLS[4],
  { field: 'id', header: 'Employee ID', width: 10 }, { field: 'union', header: 'Union', width: 14 }, { field: 'dept', header: 'Department', width: 12 }, COLS[5]];
// Editable pay inputs: hours validated, status from a list. Edits are undoable (Ctrl+Z) and paste works with cell selection.
const STATUS_OPTS = [{ value: 'approved', label: 'Approved' }, { value: 'in-review', label: 'In review' }, { value: 'draft', label: 'Draft' }, { value: 'failed', label: 'Failed' }];
const EDIT_COLS: UI.DataColumn<Emp>[] = [COLS[0], COLS[1],
  { field: 'status', header: 'Status', type: 'status', width: 10, editable: true, editor: 'select', options: STATUS_OPTS },
  { field: 'hours', header: 'Regular', type: 'hours', width: 8, editable: true, editor: 'number', group: 'Hours', total: 'sum', validate: v => (Number(v) < 0 || Number(v) > 80 ? 'Enter 0 to 80 hours' : undefined) },
  { field: 'ot', header: 'Overtime', type: 'hours', width: 8, editable: true, editor: 'number', group: 'Hours', total: 'sum', validate: v => (Number(v) < 0 || Number(v) > 40 ? 'Enter 0 to 40 hours' : undefined) },
  { ...COLS[5], flex: 1 }];
const GROUPED_COLS: UI.DataColumn<Emp>[] = COLS.map(c => (c.field === 'hours' || c.field === 'ot' ? { ...c, group: 'Hours' } : c));
interface CostRow { id: string; path: string[]; name: string; budget: number; spent: number }
const COST: CostRow[] = [
  { id: 'j1', path: ['Harbourfront Tower B'], name: 'Harbourfront Tower B', budget: 1840000, spent: 1212400 },
  { id: 'j1a', path: ['Harbourfront Tower B', '16-120 Power'], name: '16-120 Power', budget: 420000, spent: 301250 },
  { id: 'j1b', path: ['Harbourfront Tower B', '03-300 Concrete'], name: '03-300 Concrete', budget: 690000, spent: 512900 },
  { id: 'j2', path: ['Riverside Clinic'], name: 'Riverside Clinic', budget: 960000, spent: 288100 },
  { id: 'j2a', path: ['Riverside Clinic', '06-100 Framing'], name: '06-100 Framing', budget: 310000, spent: 144600 },
];
const VIEWS: UI.TableView[] = [
  { id: 'all', label: 'All columns', state: { columns: { columnVisibilityModel: {} }, sorting: { sortModel: [] }, filter: { filterModel: { items: [] } } } },
  { id: 'ot', label: 'Overtime review', state: { columns: { columnVisibilityModel: { group: false } }, sorting: { sortModel: [{ field: 'ot', sort: 'desc' }] }, filter: { filterModel: { items: [{ field: 'ot', operator: '>', value: 3 }] } } } },
];
function TableTools({ edit, views }: { edit?: boolean; views?: boolean }) { const [v, setV] = useState<string | undefined>(); const [list, setList] = useState(VIEWS);
  return <UI.TableToolbar title="Employees" noun="employees" start={views ? <UI.DataTableViews views={list} value={v} onChange={setV} onSave={state => setList(l => [...l, { id: `v${l.length}`, label: `My view ${l.length - 1}`, state }])} /> : <UI.SearchField aria-label="Search employees" placeholder="Search employees" />}
    end={<>{edit && <UI.DataTableUndoRedo />}<UI.DataTableFiltersButton /><UI.DataTableColumnsButton /><UI.DataTableExportMenu fileName="employees" /></>} />; }
function TreeDemo() { return <div style={{ width: '100%', minWidth: '40rem' }}><UI.DataTable<CostRow> label="Jobs and cost codes" noun="cost codes" rows={COST} pageSize={false} treeData={{ getPath: r => r.path, header: 'Job / cost code' }}
  columns={[{ field: 'budget', header: 'Budget', type: 'currency', width: 10 }, { field: 'spent', header: 'Spent', type: 'currency', width: 10, flex: 1 }]} /></div>; }
function TableDemo(p: Props) {
  const [s, setS] = useState<Array<string | number>>(p.selectable ? ['EMP-1041', 'EMP-1043'] : []);
  const rows = p.empty ? [] : p.few ? ROWS.slice(0, 6) : ROWS;
  return <div style={{ width: '100%', minWidth: '56rem', contain: 'inline-size' }}><UI.DataTable<Emp> label="Employees" rows={rows} columns={p.wideCols ? WIDE_COLS : p.editable ? EDIT_COLS : p.groups ? GROUPED_COLS : COLS} noun="employees"
    cellSelection={!!p.cellSel} listView={p.list ? r => <UI.AvatarItem primaryText={r.name} secondaryText={`${r.group} · ${UI.formatCurrency(r.gross, 'USD', { cents: true })}`} /> : undefined} listBreakpoint={p.list ? 200 : undefined}
    checkboxSelection={!!p.selectable} selection={s} onSelectionChange={setS} totals={!!p.totals} groupBy={p.grouped ? ['group'] : undefined}
    density={(p.density as 'standard') || 'standard'} loading={!!p.loading} pageSize={p.paged ? 10 : false} height={p.height ? Number(p.height) : undefined}
    detail={p.detail ? r => <UI.DetailList variant="stacked" columns={3} items={[{ label: 'Regular', value: UI.formatHours(r.hours) }, { label: 'Overtime', value: UI.formatHours(r.ot) }, { label: 'Gross', value: UI.formatCurrency(r.gross) }]} /> : undefined}
    empty={{ title: 'No employees match', description: 'Try another name or clear the filters.' }}
    toolbar={p.tools ? <TableTools edit={!!p.editable} views={!!p.views} /> : p.toolbar ? <UI.TableToolbar title="Employees" selectedCount={s.length} onClearSelection={() => setS([])} noun="employees" start={<UI.SearchField aria-label="Search employees" placeholder="Search employees" />} bulkActions={<UI.Button size="sm">Approve</UI.Button>} /> : undefined} /></div>;
}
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

/* ---------------------------------------------------------------- Modal */
const MODAL_REM: Record<string, number> = { sm: 30, md: 37.5, lg: 50, xl: 60 };
function ModalDemo(p: Props) { const [o, setO] = useState(true); const { tone, icon, foot, ...r } = p as { tone?: string; icon?: string; foot?: boolean };
  const w = MODAL_REM[String(p.size ?? (tone === 'destructive' ? 'sm' : 'md'))] ?? 37.5; // frame = dialog + 2rem margins + 1rem padding each side
  return <div style={{ width: '100%', minWidth: `${w + 6}rem` }}>
    {!o && <UI.Button onClick={() => setO(true)}>Open again</UI.Button>}
    <UI.Modal inline open={o} onClose={() => setO(false)} title={tone === 'destructive' ? 'Delete pay group?' : 'Assign pay group'} tone={tone as 'default'} icon={icon as UI.IconName}
      description={tone === 'destructive' ? '12 employees will move to the default pay group.' : 'Choose the pay group for 12 employees.'} {...P(r)}
      footer={<><UI.Button hierarchy="secondary-gray" onClick={() => setO(false)}>Cancel</UI.Button><UI.Button destructive={tone === 'destructive'} onClick={() => setO(false)}>{tone === 'destructive' ? 'Delete' : 'Assign'}</UI.Button></>}
      footerStart={foot ? <UI.Checkbox label="Apply to future hires" /> : undefined}>
      {tone === 'destructive' ? undefined : <UI.Select label="Pay group" options={[{ value: 'w', label: 'Weekly field crew' }, { value: 'b', label: 'Biweekly office' }]} defaultValue="w" />}
    </UI.Modal></div>; }
const modal: DocModel = {
  id: 'modal', name: 'Modal', level: 'organism', component: 'Modal', exports: ['Modal'], api: ['ModalProps'],
  description: 'A focused task over the page: confirmations, short forms, review steps. Four widths; destructive confirmations use an alert dialog.',
  mui: 'Dialog', figma: { page: 'Modals', node: '172:4293' },
  defaults: { size: 'md', overlay: true },
  render: p => <ModalDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ tone, icon, foot, ...r }) => ({ open: '{open}', onClose: '{close}', title: tone === 'destructive' ? 'Delete pay group?' : 'Assign pay group', ...r, overlay: r.overlay === false ? '{false}' : undefined, tone: tone && tone !== 'default' ? tone : undefined, icon, footer: '{<><Button hierarchy="secondary-gray">Cancel</Button><Button>Assign</Button></>}', footerStart: foot ? '{<Checkbox label="Apply to future hires" />}' : undefined }),
  matrices: [{ id: 'tones', title: 'Tones', rows: { prop: 'tone', label: 'Tone', options: [
    { value: 'default', label: 'Default', description: 'Forms and review.' }, { value: 'destructive', label: 'Destructive', description: 'Confirms a delete; red primary; alertdialog.', props: { icon: 'trash', size: 'sm' } },
    { value: 'warning', label: 'Warning', description: 'Confirms something risky.', props: { icon: 'alert-triangle', size: 'sm' } }] }, cols: { kind: 'state', states: ['default'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 30rem', description: 'Confirmations.' }, { value: 'md', label: 'md · 37.5rem', description: 'Forms.' }, { value: 'lg', label: 'lg · 50rem', description: 'Review tables.' }, { value: 'xl', label: 'xl · 60rem', description: 'Pickers, wide review.' }], measure: [{ label: 'Width', prop: 'width', target: '.MuiDialog-paper' }] },
  configurations: { title: 'Configurations', items: [{ label: 'Footer start', description: 'A checkbox or step count on the left.', props: { foot: true } },
    { label: 'No overlay', description: 'overlay={false}: no scrim; the page stays visible and usable around a non-blocking dialog.', props: { overlay: false } }] },
  playground: [{ kind: 'toggle', prop: 'overlay', label: 'Overlay' }, sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }, { value: 'xl', label: 'xl' }]), sel('tone', 'Tone', [{ value: 'default', label: 'Default' }, { value: 'destructive', label: 'Destructive' }, { value: 'warning', label: 'Warning' }]), { kind: 'icon', prop: 'icon', label: 'Icon' }, { kind: 'toggle', prop: 'foot', label: 'Footer start' }, { kind: 'toggle', prop: 'dismissible', label: 'Dismissible' }],
  usage: { anatomy: [['Overlay', 'Blanket scrim (on by default); click closes when dismissible'], ['Header', 'Icon, title (1.125rem), description, close'], ['Body', 'Scrolls; menus inside open above the modal'], ['Footer', 'Actions right, primary last']], when: ['A short task that blocks the page until done'], whenNot: ['Reading detail: use SidePanel', 'Feedback: use Toast'],
    dos: ['Name the primary button with the verb (Assign, Delete)', 'Keep forms short; long ones belong on a page'], donts: ["Don't stack modals", "Don't put metadata in the footer"], accessibility: ['Focus moves in, is trapped, and returns to the trigger; Escape closes unless dismissible is false', 'Destructive confirmations are role="alertdialog"'] },
  conflicts: [{ item: 'Widths', figma: '25 / 30 / 40rem', product: '30 / 37.5 / 50 / 60rem', kept: 'Product' }],
};

/* ---------------------------------------------------------------- Side panel */
// Every demo is a rebuild of a panel in the product prototypes, composed only from library parts:
// holiday detail (holiday calendar v3), push history (GL), vacation request (time off), payout configuration (vacation pay),
// employee details (users), filing record (Tax Center) and employee pay (payroll V3).
type PanelKind = 'holiday' | 'history' | 'request' | 'config' | 'employee' | 'filing' | 'pay';
const KIND_SIZE: Record<PanelKind, 'sm' | 'md' | 'lg'> = { holiday: 'sm', history: 'sm', request: 'md', config: 'md', employee: 'md', filing: 'md', pay: 'lg' };
const SIZE_KIND: Record<string, PanelKind> = { sm: 'holiday', md: 'request', lg: 'pay' };
const btn = (label: string, h: UI.ButtonProps['hierarchy'], onClick?: () => void, more: Partial<UI.ButtonProps> = {}) => <UI.Button hierarchy={h} onClick={onClick} {...more}>{label}</UI.Button>;

interface PolicyRow { name: string; method: string; start: string; end: string; tenure: string; overrides: number; status: string; [k: string]: unknown }
const POLICIES: PolicyRow[] = [
  { name: 'Union 2027 rates', method: 'Payout per period', start: '4 Jan 2027', end: 'Ongoing', tenure: 'TC 02', overrides: 2, status: 'Upcoming' },
  { name: 'Standard 4%', method: 'Accrue per period', start: '30 Mar 2026', end: '3 Jan 2027', tenure: '—', overrides: 0, status: 'Active' },
  { name: 'Union 10%', method: 'Payout per period', start: '5 Jan 2026', end: '29 Mar 2026', tenure: 'TC 01', overrides: 3, status: 'Ended' }];
const POLICY_TONE: Record<string, UI.BadgeColor> = { Upcoming: 'information', Active: 'success', Ended: 'neutral' };
interface BalanceRow { category: string; accrual: string; balance: string; [k: string]: unknown }
interface EarnLine { day: string; type: string; job: string; project: string; code: string; hours: number; rate: string; amount: number; [k: string]: unknown }
const EARN_LINES: EarnLine[] = ['Mon, Aug 31', 'Tue, Sep 1', 'Wed, Sep 2', 'Thu, Sep 3', 'Fri, Sep 4'].map(day => ({ day, type: 'REG Hours', job: 'General Labourer', project: 'Harbourfront Tower B', code: '16-120 Power', hours: 7.85, rate: '$26.00 / hr', amount: 204.1 }))
  .concat([{ day: 'Wed, Sep 2', type: 'OT Hours', job: 'General Labourer', project: 'Harbourfront Tower B', code: '16-120 Power', hours: 2.44, rate: '$39.00 / hr', amount: 95.16 }]);
const rowMenu = (noun: string) => <UI.DropdownMenu label={`${noun} actions`} align="end" items={[{ id: 'e', label: 'Edit', icon: 'edit-02' as UI.IconName }, { id: 'n', label: 'End', icon: 'calendar' as UI.IconName }, { id: 'd', label: 'Delete', icon: 'trash-01' as UI.IconName, destructive: true }]}
  trigger={t => <UI.IconButton {...t} icon="dots-vertical" label={`${noun} actions`} hierarchy="tertiary-gray" size="xs" />} />;

/** The header, body and footer of each product panel. */
function panelParts(kind: PanelKind, close: () => void, s: { status: string; setStatus: (v: string) => void; tab: string; setTab: (v: string) => void; idx: number; setIdx: (n: number) => void; manual: boolean; setManual: (b: boolean) => void }): Omit<UI.SidePanelProps, 'open' | 'onClose'> {
  switch (kind) {
    case 'holiday': { const H = ["New Year's Day", 'Memorial Day', 'Independence Day', 'Company Day', 'Labor Day', 'Thanksgiving', 'Christmas Day'];
      return { title: H[s.idx - 1], subtitle: 'Paid holiday · Thu, Jan 1, 2026',
        headerActions: <UI.RecordPager index={s.idx} total={7} noun="holiday" onPrevious={() => s.setIdx(Math.max(1, s.idx - 1))} onNext={() => s.setIdx(Math.min(7, s.idx + 1))} />,
        footer: <>{btn('Edit pay rules', 'secondary-gray')}{btn('Done', 'primary', close)}</>,
        children: <>
          <UI.PanelSection appearance="plain" title="Holiday"><UI.DetailList bordered labelWidth="7.5rem" items={[{ label: 'Date', value: 'Thu, Jan 1, 2026' }, { label: 'Observed on', value: 'Same day' }, { label: 'Pay status', value: 'Paid' }, { label: 'Rules', value: 'Same as paid holidays' }]} /></UI.PanelSection>
          <UI.PanelSection appearance="plain" title="If not worked"><UI.DetailList bordered labelWidth="7.5rem" items={[{ label: 'Pay', value: 'Paid at regular shift hours' }, { label: 'Benefits', value: 'No benefits' }, { label: 'Vacation', value: 'Holiday prevails over vacation' }]} /></UI.PanelSection>
          <UI.PanelSection appearance="plain" title="If worked"><UI.DetailList bordered labelWidth="7.5rem" items={[{ label: 'Pay', value: 'Regular rate' }, { label: 'Benefits', value: 'No benefits' }]} /></UI.PanelSection>
          <UI.PanelSection appearance="plain" title="Eligibility" actions={<UI.Text size="small" color="color.text.subtlest">Same for all holidays</UI.Text>}><UI.DetailList bordered labelWidth="7.5rem" items={[{ label: 'Work requirement', value: 'Day before and day after' }, { label: 'Days skipped', value: 'Sat, Sun' },
            { label: 'Leave counted as worked', value: <UI.TagGroup label="Leave types">{['Jury Duty Time Off', 'Bereavement Time Off', 'Paid Holiday'].map(t => <UI.Tag key={t} text={t} size="sm" />)}</UI.TagGroup> }]} /></UI.PanelSection>
        </> }; }
    case 'history': return { title: 'Push history', subtitle: 'General ledger · Nov 7 – 13, 2026 (Regular)', overlay: false,
      footer: btn('Export CSV', 'secondary-gray', undefined, { leadingIcon: 'download-01' as UI.IconName }),
      children: <UI.Timeline label="Push history" items={[
        { id: '3', title: 'Resynced and rechecked', description: 'Cost type not associated with the project and cost code · 3 time cards · Check passed', time: 'Melissa Grant · Fri, Nov 20 · 4:14 PM UTC', tone: 'success', current: true },
        { id: '2', title: 'Pushed to Sage Intacct', description: '1 journal entry · 412 lines · 2 warnings', time: 'Melissa Grant · Thu, Nov 19 · 9:02 AM UTC', tone: 'warning' },
        { id: '1', title: 'Journal entry generated', description: 'Payroll Nov 7 – 13 · Regular', time: 'System · Thu, Nov 19 · 8:58 AM UTC', tone: 'neutral' }]} /> };
    case 'request': return { eyebrow: 'Sent from the worker app on Oct 27', title: 'Vacation days request', bodyBackground: 'sunken',
      headerActions: <UI.StatusDot tone="information">Pending</UI.StatusDot>,
      footer: <>{btn('Reject', 'secondary-gray', close)}{btn('Approve', 'primary', close)}</>,
      children: <>
        <UI.PanelSection title="Request details"><UI.DetailList variant="stacked" columns={2} items={[
          { label: 'Employee', value: <><b>Troman Mantir</b><br /><UI.Text size="small" color="color.text.subtle">EMP00822 · Ontario</UI.Text></> },
          { label: 'Vacation configuration', value: <>Ontario – accrue & hold<br /><UI.Badge color="information" variant="outline" size="sm">Accrue & hold</UI.Badge></> },
          { label: 'Request', value: 'Vacation days' }, { label: 'When', value: 'Nov 23 – Nov 24' }, { label: 'Time', value: '16 hrs (2 days)' }, { label: 'Approver', value: 'Jose Mann, Gorkal Eternity' }]} /></UI.PanelSection>
        <UI.PanelSection title="Effect on vacation pay">
          <UI.SectionMessage appearance="success" title="Covered by the balance." />
          <UI.MetricCardGroup label="Vacation pay balance" minCardWidth="9rem">
            <UI.MetricCard label="Balance now" value="$749.00" /><UI.MetricCard label="This request" value="$720.00" note="16 hrs × $45.00" /><UI.MetricCard label="After" value="$29.00" note="≈ 0.6 hrs left" />
          </UI.MetricCardGroup>
          <UI.Text as="p" color="color.text.subtle">Paid on the Nov 6 payroll. Troman keeps $29.00.</UI.Text>
        </UI.PanelSection>
      </> };
    case 'config': return { title: 'Vacation payout configuration', bodyBackground: 'sunken',
      footer: <>{btn('Cancel', 'secondary-gray', close)}{btn('Save', 'primary')}</>,
      children: <>
        <UI.PanelSection title="Configuration details"><UI.Grid templateColumns={2} gap="space.200"><UI.TextField label="Name" required placeholder="Enter name" />
          <UI.Select label="Method" required searchable={false} options={[{ value: 'a', label: 'Accrue per period' }, { value: 'p', label: 'Payout per period' }]} defaultValue="a" /></UI.Grid>
          <UI.TextArea label="Notes" placeholder="Add notes…" rows={3} /></UI.PanelSection>
        <UI.PanelSection title="Tenure"><UI.Select label="Select tenure configuration" required searchable={false} options={[{ value: 'n', label: 'None' }, { value: '1', label: 'TC 01' }, { value: '2', label: 'TC 02' }]} defaultValue="n" />
          <UI.TextField label="Amount % of eligible earnings" format="percent" placeholder="Enter value" /></UI.PanelSection>
        <UI.PanelSection title="Overrides"><UI.SimpleTable<{ type: string; pct: string; method: string; [k: string]: unknown }> label="Overrides" rows={[]} emptyText="No overrides added." columns={[{ key: 'type', header: 'Earning type' }, { key: 'pct', header: 'Override %' }, { key: 'method', header: 'Method' }]} />
          <div>{btn('Add override', 'link-color', undefined, { leadingIcon: 'plus' as UI.IconName })}</div></UI.PanelSection>
      </> };
    case 'employee': return { eyebrow: 'Employee details', title: 'Emily Davis', bodyBackground: 'sunken',
      headerActions: <UI.StatusMenuButton label="Employee status" value={s.status} onChange={s.setStatus} options={[{ value: 'enabled', label: 'Enabled', tone: 'success' }, { value: 'disabled', label: 'Disabled', tone: 'neutral' }]} />,
      tabs: undefined,
      footer: <>{btn('Cancel', 'secondary-gray', close)}{btn('Save', 'primary', undefined, { disabled: true })}</>,
      children: <>
        <UI.SegmentedControl label="Employee details" variant="dark" size="md" fullWidth value={s.tab} onChange={s.setTab} items={['Deductions', 'Pay rates', 'Reimbursements', 'Vacation payout', 'Documents'].map(l => ({ value: l, label: l }))} />
        <UI.PanelSection title="Vacation" description="Set vacation payout configuration for every payroll of your worker.">
          <UI.SimpleTable<PolicyRow> label="Vacation payout policies" rows={POLICIES} columns={[{ key: 'name', header: 'Name' }, { key: 'method', header: 'Method' }, { key: 'start', header: 'Start date' }, { key: 'end', header: 'End date' },
            { key: 'overrides', header: 'Overrides', render: r => <UI.Badge size="sm" shape="square">{r.overrides}</UI.Badge> }, { key: 'status', header: 'Status', render: r => <UI.Badge size="sm" color={POLICY_TONE[r.status]}>{r.status}</UI.Badge> },
            { key: 'tenure', header: '', render: r => r.status === 'Ended' ? null : rowMenu(r.name) }]} />
          <UI.Inline spread="space-between" alignBlock="center">{btn('Assign vacation policy', 'secondary-color', undefined, { size: 'sm' })}{btn('View payout history', 'link-color', undefined, { leadingIcon: 'clock-rewind' as UI.IconName })}</UI.Inline>
        </UI.PanelSection>
        <UI.PanelSection title="Time off policy assignment">
          <UI.Select isMulti label="Time off approvers" maxChips={3} options={['John Doe', 'Jane Smith', 'Alice Johnson', 'Michael Brown', 'Emily Davis'].map(n => ({ value: n, label: n }))} defaultValue={['John Doe', 'Jane Smith', 'Alice Johnson', 'Michael Brown', 'Emily Davis']} />
          <UI.SimpleTable<BalanceRow> label="Time off balances" rows={[{ category: 'Festival leave', accrual: '07/13/2026', balance: '30.00 (3.75 days)' }, { category: 'Paid vacation', accrual: '12/25/2026', balance: '120.00 (15.00 days)' }]}
            columns={[{ key: 'category', header: 'Category' }, { key: 'accrual', header: 'Accrual date' }, { key: 'balance', header: 'Balance (hrs)' }, { key: 'category', header: '', render: r => rowMenu(r.category) }]} />
        </UI.PanelSection>
      </> };
    case 'filing': return { eyebrow: 'Filing · Kentucky', title: 'Lexington-Fayette Urban County Occupational License Fee Annual Reconciliation', subtitle: 'Company filing record.', bodyBackground: 'sunken',
      headerActions: <><UI.Badge color="neutral" dot size="sm">Pending</UI.Badge>{btn('Export PDF', 'secondary-gray', undefined, { size: 'sm', leadingIcon: 'download-01' as UI.IconName })}</>,
      tabs: <UI.Tabs label="Filing" value={s.tab === 'config' ? 'config' : 'overview'} onChange={s.setTab} items={[{ id: 'overview', label: 'Filing overview' }, { id: 'config', label: 'Filing configuration' }]} />,
      footer: <div style={{ marginRight: 'auto' }}>{btn('Close', 'secondary-gray', close)}</div>,
      children: <>
        <UI.PanelSection title="Filing details" description="As captured for Elevate Concrete Systems LLC.">
          <UI.DetailList valueAlign="end" items={[{ label: 'Type', value: 'Original' }, { label: 'Period', value: 'Annual 2026' }, { label: 'Period start', value: 'Jan 1, 2026' }, { label: 'Period end', value: 'Dec 31, 2026' }, { label: 'Payday' },
            { label: 'Due on', value: 'Feb 28, 2027' }, { label: 'Filed on' }, { label: 'Status', value: <UI.Badge color="neutral" dot size="sm">Pending</UI.Badge> }, { label: 'Filing attempts', value: '0' },
            { label: 'Document', value: btn('Export draft PDF', 'secondary-gray', undefined, { size: 'xs', leadingIcon: 'download-01' as UI.IconName }) }, { label: 'Filing ID', value: <code>com_fil_QTchbywqA4z6zgBtArKc</code> }]} />
        </UI.PanelSection>
        <UI.PanelSection title="Filing history"><UI.Timeline variant="list" label="Filing history" items={[{ id: '1', title: 'Filing created', time: 'Sun, Jan 4, 2026', tone: 'neutral', status: <UI.Badge color="neutral" dot size="sm">Pending</UI.Badge> }]} /></UI.PanelSection>
      </> };
    case 'pay': return { title: 'Rhodes, Margaret', subtitle: '200000', leading: <UI.Avatar name="Margaret Rhodes" size="xl" />,
      headerActions: <UI.Toggle label="Manual payment" checked={s.manual} onChange={s.setManual} />,
      tabs: <UI.Tabs label="Employee pay" value={s.tab === 'time' ? 'time' : 'pay'} onChange={s.setTab} items={[{ id: 'pay', label: 'Pay' }, { id: 'time', label: 'Timesheet' }]} />,
      footer: <>{btn('Cancel', 'secondary-gray', close)}{btn('Save', 'primary')}</>,
      children: <UI.Stack space="space.200">
        <UI.DetailList variant="strip" items={[{ label: 'Hours', value: '41.69' }, { label: 'Earnings', value: '$1,115.66' }, { label: "Add'l earnings", value: '$0.00' }, { label: 'Reimbursements', value: '$0.00' }, { label: 'Employee benefits', value: '$0.00' }, { label: 'Employee deductions', value: '$275.11' }, { label: 'Gross pay', value: '$1,115.66' }]} />
        <UI.Accordion appearance="cards" chevron="start" defaultOpen={['earn']} type="multiple" items={[
          { id: 'earn', title: 'Earnings', actions: btn('Add earning', 'secondary-gray', undefined, { size: 'sm', leadingIcon: 'plus' as UI.IconName }), content:
            <UI.SimpleTable<EarnLine> label="Earnings" rows={EARN_LINES} columns={[{ key: 'day', header: 'Description' }, { key: 'type', header: '', render: r => <><div>{r.type}</div><UI.Text size="small" color="color.text.subtlest">{r.job} • {r.project}</UI.Text></> },
              { key: 'project', header: 'Project' }, { key: 'code', header: 'Cost code' }, { key: 'hours', header: 'Hours', type: 'hours', total: true }, { key: 'rate', header: 'Rate' }, { key: 'amount', header: 'Gross amount', type: 'currency', total: true },
              { key: 'job', header: '', render: r => <UI.Inline space="space.050"><UI.IconButton icon="edit-05" label={`Edit ${r.day} ${r.type}`} hierarchy="tertiary-gray" size="xs" /><UI.IconButton icon="trash-01" label={`Delete ${r.day} ${r.type}`} hierarchy="tertiary-gray" size="xs" /></UI.Inline> }]} /> },
          { id: 'ben', title: 'Benefits', content: 'No benefits this period.' }, { id: 'ded', title: 'Deductions', content: 'Federal, state and 401(k).' }]} />
      </UI.Stack> };
  }
}

// The page each panel opens from, so the demo reads as a real 1920 × 1080 Lumber screen.
const PANEL_PAGE: Record<PanelKind, { nav: string; title: string; description: string; cols: string[]; rows: string[][] }> = {
  holiday: { nav: 'settings', title: 'Holiday calendar', description: 'Holidays, pay rules, and eligibility for the union contract.', cols: ['Holiday', 'Date', 'Observed'], rows: [["New Year's Day", 'Thu, Jan 1, 2026', 'Same day'], ['Memorial Day', 'Mon, May 25, 2026', 'Same day'], ['Independence Day', 'Sat, Jul 4, 2026', 'Fri, Jul 3'], ['Labor Day', 'Mon, Sep 7, 2026', 'Same day'], ['Thanksgiving', 'Thu, Nov 26, 2026', 'Same day']] },
  history: { nav: 'reports', title: 'General Ledger', description: 'General ledger export for payroll journal entries.', cols: ['Check', 'Items', 'Status'], rows: [['Employee accounts', '12', 'Blocked'], ['Project accounts', '4', 'Pending'], ['New payroll items', '3', 'Pending'], ['Time card details missing', '8', 'Pending']] },
  request: { nav: 'time', title: 'Vacation', description: 'Vacation days, cash outs and their effect on vacation pay for every employee.', cols: ['Employee', 'Submitted on', 'Start date', 'End date', 'Hours requested'], rows: [['Akon Smith', '10/28/2026', '11/16/2026', '11/17/2026', '16 hrs'], ['Troman Mantir', '10/27/2026', '11/23/2026', '11/24/2026', '16 hrs'], ['Nick D\'accord', '09/04/2026', '09/14/2026', '09/14/2026', '8 hrs'], ['Jimank Arihant', '07/06/2026', '07/16/2026', '07/16/2026', '8 hrs']] },
  config: { nav: 'settings', title: 'Vacation pay', description: 'Define vacation payout policies and how the amount is getting accrued.', cols: ['Vacation payout', 'Tenure configuration'], rows: [['Standard 4%', 'None'], ['Union 10%', 'TC 01'], ['Union 2027 rates', 'TC 02'], ['Seasonal 6%', 'None']] },
  employee: { nav: 'people', title: 'Users', description: 'Employees, contractors and crews.', cols: ['First name', 'Last name', 'Employee code', 'Role'], rows: [['Andrew', 'Monahan', '432101', 'Worker'], ['Sophia', 'Johnson', '432130', 'Worker'], ['Emily', 'Davis', '432135', 'Worker'], ['Olivia', 'Brown', '432137', 'Worker'], ['Daniel', 'Foster', '432141', 'Worker']] },
  filing: { nav: 'pay', title: 'Tax Center', description: 'Monitor readiness, manage jurisdiction setup, and resolve tax filing and deposit issues.', cols: ['Year', 'Period', 'Filing', 'Jurisdiction'], rows: [['2026', 'Annual', 'Lexington-Fayette Urban County Occupational License Fee', 'Kentucky'], ['2026', 'Annual', 'Canton Local Income Tax Annual Reconciliation', 'Ohio'], ['2026', 'Annual', 'Columbus Local Income Tax Annual Reconciliation', 'Ohio'], ['2026', 'Annual', 'Kentucky State Income Tax Annual Reconciliation', 'Kentucky']] },
  pay: { nav: 'pay', title: 'Field Crew', description: '419 employees · 89 contractors', cols: ['Name', 'Hours', 'Gross pay'], rows: [['Rhodes, Margaret', '41.69', '$1,115.66'], ['Caron, Tomas', '40.0', '$1,040.00'], ['Roy, Chen', '38.5', '$1,001.00'], ['Jackson, Robert', '42.0', '$1,131.00']] },
};
const STAGE_NAV: UI.TopNavItem[] = [{ id: 'time', label: 'Time' }, { id: 'pay', label: 'Pay' }, { id: 'people', label: 'Resources' }, { id: 'reports', label: 'Reports' }, { id: 'settings', label: 'Settings' }];

/** A 1920 × 1080 screen scaled to the docs column: the panel's share of the screen reads as it does in the product. */
function ScreenStage({ children }: { children: React.ReactNode }) {
  const outer = React.useRef<HTMLDivElement>(null); const inner = React.useRef<HTMLDivElement>(null); const [k, setK] = useState(0.5);
  React.useLayoutEffect(() => { const o = outer.current, i = inner.current; if (!o || !i) return;
    const fit = () => setK(o.clientWidth / i.offsetWidth); fit(); const ro = new ResizeObserver(fit); ro.observe(o); return () => ro.disconnect(); }, []);
  return <div ref={outer} className="lds-docs-stage" style={{ position: 'relative', width: '100%', minWidth: '40rem', aspectRatio: '16 / 9', borderRadius: 'var(--lds-radius-large)', overflow: 'hidden', border: '1px solid var(--lds-color-border)' }}>
    <div ref={inner} style={{ position: 'absolute', top: 0, left: 0, width: '120rem', height: '67.5rem', transform: `scale(${k})`, transformOrigin: '0 0', background: 'var(--lds-elevation-surface-sunken)', display: 'flex', flexDirection: 'column' }}>{children}</div>
  </div>;
}

function PanelStage({ kind, size, overlay = true }: { kind: PanelKind; size?: 'sm' | 'md' | 'lg'; overlay?: boolean }) {
  const [o, setO] = useState(true); const [status, setStatus] = useState('enabled'); const [tab, setTab] = useState('Vacation payout'); const [idx, setIdx] = useState(1); const [manual, setManual] = useState(false);
  const close = () => setO(false); const parts = panelParts(kind, close, { status, setStatus, tab, setTab, idx, setIdx, manual, setManual }); const pg = PANEL_PAGE[kind];
  return <ScreenStage>
    <UI.TopNavigation logo={<UI.Logo />} items={STAGE_NAV} activeId={pg.nav} actions={[{ id: 'bell', icon: 'bell', label: 'Notifications' }, { id: 'settings', icon: 'settings', label: 'Settings' }]} />
    <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
      <div style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }} {...({ inert: o && parts.overlay !== false && overlay ? '' : undefined } as object)}>
        <UI.PageHeader title={pg.title} description={pg.description} size="large" actions={!o ? <UI.Button onClick={() => setO(true)}>Open the panel again</UI.Button> : undefined} />
        <UI.Card padding="none"><UI.SimpleTable<Record<string, string>> label={pg.title} rows={pg.rows.map(r => Object.fromEntries(r.map((v, j) => [`c${j}`, v])))} columns={pg.cols.map((h, j) => ({ key: `c${j}`, header: h }))} /></UI.Card>
      </div>
      <UI.SidePanel inline open={o} onClose={close} size={size ?? KIND_SIZE[kind]} {...parts} overlay={parts.overlay === false ? false : overlay} />
    </div>
  </ScreenStage>;
}

const PANEL_KINDS: Array<{ kind: PanelKind; label: string; description: string; code: string }> = [
  { kind: 'holiday', label: 'Record detail · sm', description: 'Holiday calendar: read-only detail for one row, stepped with the pager. Plain sections, bordered detail lists, Done.',
    code: '<SidePanel size="sm" title="New Year\'s Day" subtitle="Paid holiday · Thu, Jan 1, 2026" headerActions={<RecordPager … />} footer={<><Button hierarchy="secondary-gray">Edit pay rules</Button><Button>Done</Button></>}>\n  <PanelSection appearance="plain" title="Holiday"><DetailList bordered items={…} /></PanelSection>\n</SidePanel>' },
  { kind: 'history', label: 'Activity history · sm', description: 'GL: what happened and who did it, newest first. No overlay, so the report stays usable; one footer action.',
    code: '<SidePanel size="sm" overlay={false} title="Push history" footer={<Button hierarchy="secondary-gray" leadingIcon="download-01">Export CSV</Button>}>\n  <Timeline items={…} />\n</SidePanel>' },
  { kind: 'request', label: 'Request review · md', description: 'Time off: an approval. Eyebrow says where it came from, status beside the close button, sunken body with cards, Reject / Approve.',
    code: '<SidePanel eyebrow="Sent from the worker app on Oct 27" title="Vacation days request" bodyBackground="sunken" headerActions={<StatusDot tone="information">Pending</StatusDot>} footer={…}>\n  <PanelSection title="Request details"><DetailList variant="stacked" items={…} /></PanelSection>\n  <PanelSection title="Effect on vacation pay"><SectionMessage appearance="success" title="Covered by the balance." /><MetricCardGroup>…</MetricCardGroup></PanelSection>\n</SidePanel>' },
  { kind: 'config', label: 'Configuration form · md', description: 'Vacation pay settings: create or edit a policy. One card per group of fields, tables with an add link, Cancel / Save.',
    code: '<SidePanel title="Vacation payout configuration" bodyBackground="sunken" footer={…}>\n  <PanelSection title="Configuration details"><TextField label="Name" required /> <Select label="Method" … /></PanelSection>\n  <PanelSection title="Overrides"><SimpleTable … /><Button hierarchy="link-color" leadingIcon="plus">Add override</Button></PanelSection>\n</SidePanel>' },
  { kind: 'employee', label: 'Employee record · md', description: 'Users: everything about one employee. Status menu in the header, dark segmented tabs in the body, cards with tables and row menus.',
    code: '<SidePanel eyebrow="Employee details" title="Emily Davis" bodyBackground="sunken" headerActions={<StatusMenuButton … />} footer={…}>\n  <SegmentedControl variant="dark" fullWidth items={…} />\n  <PanelSection title="Vacation" description="…"><SimpleTable … /></PanelSection>\n</SidePanel>' },
  { kind: 'filing', label: 'Filing record · md', description: 'Tax Center: a long-titled record with an export, underline tabs, values aligned right, and Close on the left.',
    code: '<SidePanel eyebrow="Filing · Kentucky" title="…" subtitle="Company filing record." bodyBackground="sunken" headerActions={<><Badge dot>Pending</Badge><Button size="sm">Export PDF</Button></>} tabs={<Tabs … />} footer={<Button hierarchy="secondary-gray">Close</Button>}>\n  <PanelSection title="Filing details"><DetailList valueAlign="end" items={…} /></PanelSection>\n</SidePanel>' },
  { kind: 'pay', label: 'Employee pay · lg', description: 'Payroll V3: editing one employee\'s pay. Avatar header with a toggle, tabs, the pay summary strip, then earnings, benefits and deductions as card accordions.',
    code: '<SidePanel size="lg" leading={<Avatar size="xl" … />} title="Rhodes, Margaret" subtitle="200000" headerActions={<Toggle label="Manual payment" />} tabs={<Tabs … />} footer={…}>\n  <DetailList variant="strip" items={…} />\n  <Accordion appearance="cards" items={[{ title: "Earnings", actions: <Button>Add earning</Button>, content: <SimpleTable … /> }, …]} />\n</SidePanel>' },
];

const sidePanel: DocModel = {
  id: 'side-panel', wide: true, name: 'Side panel', level: 'organism', component: 'SidePanel', exports: ['SidePanel', 'PanelSection'], api: ['SidePanelProps', 'PanelSectionProps'],
  description: 'Detail, review or editing for one record without leaving the page. The panel is a frame: header (eyebrow, title, status and actions), optional tabs, a body of PanelSections, and footer actions. What goes inside comes from the library. Every example below is a rebuild of a panel in the product.',
  mui: 'Drawer (right)', figma: { page: 'Slideout menus', node: '231:922' },
  defaults: { kind: 'request', overlay: true },
  render: p => { const kind = (p.kind as PanelKind) ?? SIZE_KIND[String(p.size)] ?? 'request'; return <PanelStage key={JSON.stringify(p)} kind={kind} size={(p.size as 'sm') ?? KIND_SIZE[kind]} overlay={p.overlay !== false} />; },
  toProps: ({ kind, ...r }) => { const k = (kind as PanelKind) ?? 'request'; return { size: r.size ?? KIND_SIZE[k], open: '{open}', onClose: '{close}', title: '…', bodyBackground: ['request', 'config', 'employee', 'filing'].includes(k) ? 'sunken' : undefined, overlay: r.overlay === false ? '{false}' : undefined, footer: '{…}' }; },
  matrices: [{ id: 'sizes', title: 'Sizes', description: 'Shares of the screen (here, of the demo stage). sm 25%: one record\'s detail or history. md 50%: review, configuration and records with several sections. lg 75%: editing with tables.', rows: { prop: 'size', label: 'Size', options: [
    { value: 'sm', label: 'sm · 25%', description: 'Record detail and history (holiday detail, push history).' },
    { value: 'md', label: 'md · 50%', description: 'Requests, configuration, employee and filing records.' },
    { value: 'lg', label: 'lg · 75%', description: 'Editing with tables (employee pay, payroll V3).' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Side panels in Lumber', description: 'Rebuilt from the prototypes with library components only. Pick the closest one and change the content, not the frame.',
    items: PANEL_KINDS.map(k => ({ label: k.label, description: k.description, props: { kind: k.kind }, render: () => <PanelStage kind={k.kind} />, code: k.code })) },
  playground: [sel('kind', 'Panel', PANEL_KINDS.map(k => ({ value: k.kind, label: k.label }))), sel('size', 'Size', [{ value: 'sm', label: 'sm · 25%' }, { value: 'md', label: 'md · 50%' }, { value: 'lg', label: 'lg · 75%' }]), { kind: 'toggle', prop: 'overlay', label: 'Overlay' }],
  usage: { anatomy: [['Overlay', 'Blanket scrim (on by default; off for history beside a report)'], ['Header', 'Eyebrow, title, subtitle; status, pager or actions; close. Avatar before the title on employee records'], ['Tabs', 'Optional: underline Tabs under the header, or a dark SegmentedControl in a sunken body'], ['Body', 'Scrolls. White with plain PanelSections, or sunken (grey) with card PanelSections'], ['Footer', 'Actions right, primary last. Close alone sits left']],
    when: ['Viewing, reviewing or editing one record from a list', 'Settings objects with several groups of fields'], whenNot: ['A short decision: use Modal', 'A whole workflow with its own navigation (Tax Center jurisdiction): a page or template'],
    dos: ['Build the body from PanelSection, DetailList, SimpleTable, Accordion, Timeline and fields', 'Sunken body when there are two or more sections of different kinds', 'Add RecordPager when people step through rows'],
    donts: ["Don't put page-level KPI cards in a panel; use the DetailList strip for a record's totals", "Don't open a panel from a panel; replace the content", "Don't style the body locally; if a block is missing, add it to the library"],
    accessibility: ['A labelled dialog; focus moves in and returns to the row on close', 'Each PanelSection is a labelled region'] },
  conflicts: [{ item: 'Widths', figma: 'Fixed widths', product: 'Prototypes: about 24% (holiday), 37–46% (requests, policies, employees), 75–87% (jurisdiction, employee pay)', kept: '25% · 50% · 75% of the screen' }],
};

/* ---------------------------------------------------------------- Filters panel */
// Rebuilt from the payroll run filter drawer, time off filters panel and timesheets filters drawer.
const FILTER_CATS: UI.FilterCategory[] = [
  { id: 'employee', label: 'Employee', group: 'favorites', options: ['Akon Smith', 'Jimank Arihant', 'Nick D\'accord', 'Troman Mantir', 'Wild Ape 11', 'Olivia Rhye', 'Phoenix Baker'].map(n => ({ value: n, label: n })), searchPlaceholder: 'Search employees' },
  { id: 'type', label: 'Request type', group: 'favorites', options: [{ value: 'days', label: 'Vacation days' }, { value: 'cash', label: 'Cash out' }] },
  { id: 'status', label: 'Status', group: 'favorites', options: ['Pending', 'On hold', 'Approved', 'Paid', 'Rejected', 'Cancelled'].map(n => ({ value: n, label: n })) },
  { id: 'payment', label: 'Payment method', options: [{ value: 'dd', label: 'Direct deposit', description: 'Paid into a bank account' }, { value: 'manual', label: 'Manual', description: 'Paid outside Lumber' }] },
  { id: 'project', label: 'Project', options: [{ value: 'p101', label: 'Riverside tower', description: 'P-101' }, { value: 'p102', label: 'Harbor bridge retrofit', description: 'P-102' }, { value: 'p103', label: 'Westside warehouse', description: 'P-103' }] },
  { id: 'crew', label: 'Crew', options: ['Field crew A', 'Field crew B', 'Office'].map(n => ({ value: n, label: n })) },
  { id: 'department', label: 'Department', options: ['Operations', 'Finance', 'Site services'].map(n => ({ value: n, label: n })) },
];
function FiltersStage({ preset }: { preset?: UI.FilterValue }) {
  const [o, setO] = useState(true); const [v, setV] = useState<UI.FilterValue>(preset ?? { payment: ['dd'] });
  const n = Object.values(v).reduce((s, x) => s + x.length, 0);
  return <ScreenStage>
    <UI.TopNavigation logo={<UI.Logo />} items={STAGE_NAV} activeId="time" actions={[{ id: 'bell', icon: 'bell', label: 'Notifications' }, { id: 'settings', icon: 'settings', label: 'Settings' }]} />
    <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
      <div style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }} {...({ inert: o ? '' : undefined } as object)}>
        <UI.PageHeader title="Vacation" description="Vacation days, cash outs and their effect on vacation pay for every employee." size="large" actions={<UI.Button hierarchy="secondary-gray" leadingIcon="filter-lines" onClick={() => setO(true)}>{n ? `Filters (${n})` : 'Filters'}</UI.Button>} />
        <UI.Card padding="none"><UI.SimpleTable<Record<string, string>> label="Requests" rows={PANEL_PAGE.request.rows.map(r => Object.fromEntries(r.map((x, j) => [`c${j}`, x])))} columns={PANEL_PAGE.request.cols.map((h, j) => ({ key: `c${j}`, header: h }))} /></UI.Card>
      </div>
      <UI.FiltersPanel inline open={o} onClose={() => setO(false)} categories={FILTER_CATS} value={v} onApply={setV}
        matchLabel={d => { const k = Object.values(d).reduce((s, x) => s + x.length, 0); return <><b>{Math.max(3, 508 - k * 27)}</b> of 508 employees match</>; }} />
    </div>
  </ScreenStage>;
}
const filtersPanel: DocModel = {
  id: 'filters-panel', wide: true, name: 'Filters panel', level: 'organism', component: 'FiltersPanel', exports: ['FiltersPanel', 'FilterCategory', 'FilterValue'], api: ['FiltersPanelProps', 'FilterCategory'],
  description: 'Every filter for a list in one side panel: a category rail (search, favourites, all filters; a dot marks categories with values) beside the options of the chosen category. Changes are a draft until Apply all filters. Used where a list has more filters than fit in the filter bar (payroll run, time off, timesheets).',
  mui: 'Drawer (SidePanel) + Checkbox', figma: { page: 'Filters' },
  defaults: { preset: 'one' },
  render: p => <FiltersStage key={String(p.preset)} preset={p.preset === 'none' ? {} : p.preset === 'many' ? { payment: ['dd'], status: ['Pending', 'On hold'], project: ['p101'] } : undefined} />,
  toProps: () => ({ open: '{open}', onClose: '{close}', categories: '{categories}', value: '{filters}', onApply: '{setFilters}', matchLabel: '{d => `${count(d)} of 508 employees match`}' }),
  matrices: [{ id: 'applied', title: 'Applied filters', description: 'The dot beside a category means it has values. The footer count updates as people tick options.', rows: { prop: 'preset', label: 'Applied', options: [
    { value: 'none', label: 'None', description: 'Reset all filters is disabled.' }, { value: 'many', label: 'Three categories', description: 'Payment method, status and project have values.' }] }, cols: { kind: 'state', states: ['default'] } }],
  playground: [sel('preset', 'Applied', [{ value: 'none', label: 'None' }, { value: 'one', label: 'One' }, { value: 'many', label: 'Three categories' }])],
  usage: { anatomy: [['Header', 'Title, close'], ['Category rail', 'Search filters, Favorites, All filters; dot = has values; current category tinted'], ['Options', '"N selected" and Reset, search (more than five options), Select all, checkboxes with descriptions'], ['Footer', 'Reset all filters (left), match count, Cancel, Apply all filters']],
    when: ['A list with more filters than fit in the filter bar', 'Filters people combine across several categories before applying'], whenNot: ['Two or three filters: use FilterBar chips', 'A single choice: use a Select'],
    dos: ['Pin the filters people use most as favourites', 'Show the match count so people see the effect before applying', 'Mirror applied filters as chips in the FilterBar'], donts: ["Don't apply on every tick; the panel is a draft", "Don't put date ranges and amounts here without a matching control"],
    accessibility: ['The rail is a navigation with labelled groups; the current category has aria-current', 'Applied counts are announced with each category', 'The match count is a polite live region'] },
};

/* ---------------------------------------------------------------- Accordion */
const ACC: UI.AccordionItem[] = [
  { id: 'earn', title: 'Earnings', meta: '$1,842.50', content: <UI.DetailList items={[{ label: 'Regular', value: '$1,530.00' }, { label: 'Overtime', value: '$312.50' }]} /> },
  { id: 'ded', title: 'Deductions', meta: '$214.10', content: <UI.DetailList items={[{ label: '401(k)', value: '$92.13' }, { label: 'Medical', value: '$121.97' }]} /> },
  { id: 'tax', title: 'Taxes', meta: '$388.40', content: 'Federal, state and local withholding.' },
];
const ACC_CASES = [
  { value: 'closed', label: 'Closed', props: { defaultOpen: [] } },
  { value: 'closed-hover', label: 'Closed · hover', props: { defaultOpen: [], forceState: 'hover' } },
  { value: 'open', label: 'Open', props: { defaultOpen: ['earn'] } },
  { value: 'open-hover', label: 'Open · hover', props: { defaultOpen: ['earn'], forceState: 'hover' } },
  { value: 'focus', label: 'Focus (keyboard)', props: { defaultOpen: [], forceState: 'focus' } },
];
const accordion: DocModel = {
  id: 'accordion', name: 'Accordion', level: 'organism', component: 'Accordion', exports: ['Accordion', 'AccordionItem'], api: ['AccordionProps', 'AccordionItem'],
  description: 'Sections people open one or several at a time: earnings breakdowns (list) and readiness checks (cards). Tinted headers turn grey when open; plain headers stay white for small and nested accordions.',
  mui: 'Accordion + AccordionSummary + AccordionDetails', defaults: { appearance: 'list', headerAppearance: 'tinted', defaultOpen: ['earn'] },
  render: p => { const { case: _c, ...r } = p as { case?: string }; return <div style={{ width: '100%', minWidth: '13rem' }}><UI.Accordion key={JSON.stringify(r)} items={ACC} {...P(r)} /></div>; },
  toProps: ({ case: _c, ...r }) => ({ ...r, headerAppearance: r.headerAppearance === 'tinted' ? undefined : r.headerAppearance, items: '{items}', defaultOpen: Array.isArray(r.defaultOpen) && r.defaultOpen.length ? '{["earn"]}' : undefined }),
  matrices: [
    { id: 'header', title: 'Header × state', description: 'The first header in each state. Tinted: white closed, grey (color.background.neutral) open, darker grey (neutral.hovered) on hover. Plain: white, light grey on hover.',
      rows: { prop: 'headerAppearance', label: 'Header', options: [{ value: 'tinted', label: 'Tinted', description: 'Default. Sections people work through.' }, { value: 'plain', label: 'Plain', description: 'Small or nested accordions; always white.' }] },
      cols: { kind: 'prop', prop: 'case', label: 'State', options: ACC_CASES } },
    { id: 'appearance', title: 'Appearance', description: 'List: rows in one box. Cards: each item its own card with a 4rem header.', rows: { prop: 'appearance', label: 'Appearance', options: [{ value: 'list', label: 'List', description: 'Rows in one box.' }, { value: 'cards', label: 'Cards', description: 'Separate cards, 4rem headers.' }] },
      cols: { kind: 'prop', prop: 'case', label: 'State', options: [ACC_CASES[0], ACC_CASES[2]] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Header action', description: 'actions on an item: one small button beside the header button (Add earning).', props: {}, render: () => <div style={{ width: '100%', minWidth: '20rem' }}><UI.Accordion appearance="cards" defaultOpen={['earn']} items={[{ ...ACC[0], actions: <UI.Button size="sm" hierarchy="secondary-gray" leadingIcon="plus">Add earning</UI.Button> }, ACC[1]]} /></div>, code: "items={[{ id: 'earn', title: 'Earnings', actions: <Button size=\"sm\">Add earning</Button>, content }]}" }] },
  playground: [sel('appearance', 'Appearance', [{ value: 'list', label: 'List' }, { value: 'cards', label: 'Cards' }]), sel('headerAppearance', 'Header', [{ value: 'tinted', label: 'Tinted' }, { value: 'plain', label: 'Plain' }]), sel('type', 'Type', [{ value: 'multiple', label: 'Multiple' }, { value: 'single', label: 'Single' }]), sel('chevron', 'Chevron', [{ value: 'start', label: 'Start' }, { value: 'end', label: 'End' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: { anatomy: [['Header', 'Chevron, title, meta (amount, badge), optional action button'], ['Header colour', 'Tinted: white → grey when open, darker on hover. Plain: always white'], ['Content', 'Any']],
    when: ['Long detail people scan by section'], dos: ['Put the summary figure in meta', 'Use plain headers for small accordions inside cards and panels', 'Put a section action (Add earning) in actions, not in meta'], donts: ["Don't hide required fields in closed sections", "Don't put buttons in title or meta: the header is itself a button"], accessibility: ['Headers are buttons inside h3 with aria-expanded and aria-controls', 'actions sit outside the header button so both are reachable'] },
};

/* ---------------------------------------------------------------- Card */
const card: DocModel = {
  id: 'card', name: 'Card', level: 'organism', component: 'Card', exports: ['Card'], api: ['CardProps'],
  description: 'A white surface that groups related content: header with actions, body, optional footer. Tinted headers mark self-contained sections.',
  mui: 'Custom (Paper look)', defaults: { title: 'Draft run', subtitle: 'Weekly field crew · Oct 16 – Oct 22', headerAppearance: 'default', padding: 'lg' },
  render: p => { const { act, ...r } = p as { act?: boolean }; return <div style={{ width: '30rem' }}><UI.Card {...P(r)} actions={act ? <UI.Button size="sm" hierarchy="secondary-gray">View</UI.Button> : undefined}><UI.DetailList items={[{ label: 'Employees', value: '42' }, { label: 'Gross pay', value: '$84,210.00' }]} /></UI.Card></div>; },
  toProps: ({ act, ...r }) => ({ ...r, actions: act ? '{<Button>View</Button>}' : undefined }),
  matrices: [{ id: 'header', title: 'Header × state', rows: { prop: 'headerAppearance', label: 'Header', options: [{ value: 'default', label: 'Default' }, { value: 'tinted', label: 'Tinted', description: 'Grey band with a divider.' }] }, cols: { kind: 'prop', prop: 'act', label: 'Actions', options: [{ value: false, label: 'None' }, { value: true, label: 'Header action' }] } }],
  configurations: { title: 'Configurations', items: [{ label: 'Clickable', description: 'The whole card opens detail.', props: { onClick: () => {} }, code: '<Card onClick={open} … />' }, { label: 'No padding', description: 'Edge-to-edge tables inside.', props: { padding: 'none' } }] },
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'subtitle', label: 'Subtitle' }, sel('headerAppearance', 'Header', [{ value: 'default', label: 'Default' }, { value: 'tinted', label: 'Tinted' }]), sel('padding', 'Padding', [{ value: 'lg', label: 'lg' }, { value: 'md', label: 'md' }, { value: 'none', label: 'none' }]), { kind: 'toggle', prop: 'act', label: 'Header action' }],
  usage: { anatomy: [['Header', 'Title (1rem), subtitle, actions'], ['Body', 'Padding lg / md / none'], ['Footer', 'Optional actions']], when: ['Grouping related content on a page'], dos: ['Use tinted headers for self-contained sections'], donts: ["Don't nest cards"], accessibility: ['Clickable cards are buttons'] },
};

/* ---------------------------------------------------------------- Form section */
const formSection: DocModel = {
  id: 'form-section', name: 'Form section', level: 'organism', component: 'FormSection', exports: ['FormSection'], api: ['FormSectionProps'],
  description: 'A titled group of fields: title column beside the fields on settings pages, title above inside modals and panels.',
  mui: 'Custom (grid)', defaults: { title: 'Accrual', description: 'How vacation pay builds up for this pay group.', layout: 'side', columns: 1 },
  render: p => <div style={{ width: '100%', minWidth: '40rem' }}><UI.FormSection {...P(p)}><UI.TextField label="Accrual rate" format="percent" defaultValue="4" /><UI.Select label="Accrues on" options={[{ value: 'h', label: 'Hours worked' }, { value: 'g', label: 'Gross pay' }]} defaultValue="h" /></UI.FormSection></div>,
  toProps: r => ({ ...r, children: undefined }),
  matrices: [{ id: 'layout', title: 'Layouts', rows: { prop: 'layout', label: 'Layout', options: [{ value: 'side', label: 'Side', description: 'Settings pages.' }, { value: 'stacked', label: 'Stacked', description: 'Modals and panels.' }] }, cols: { kind: 'prop', prop: 'columns', label: 'Columns', options: [{ value: 1, label: '1' }, { value: 2, label: '2' }] } }],
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, sel('layout', 'Layout', [{ value: 'side', label: 'Side' }, { value: 'stacked', label: 'Stacked' }]), sel('columns', 'Columns', [{ value: 1, label: '1' }, { value: 2, label: '2' }])],
  usage: { anatomy: [['Title column', '17.5rem max'], ['Fields', '1.25rem gaps'], ['Divider', 'Between sections']], when: ['Settings pages and long forms'], dos: ['Keep sections short and named by what they set'], donts: ["Don't exceed 51.75rem width"], accessibility: ['A section with an h3; fields keep their own labels'] },
};

/* ---------------------------------------------------------------- Checkbox tile */
const tile: DocModel = {
  id: 'checkbox-tile', name: 'Checkbox tile', level: 'organism', component: 'CheckboxTile', exports: ['CheckboxTile'], api: ['CheckboxTileProps'],
  description: 'A large selectable option with a title, description and optional icon: setup choices, plan options. Checkbox or radio.',
  mui: 'Checkbox / Radio in a label', defaults: { title: 'Certified payroll', description: 'Adds WH-347 reports for prevailing-wage jobs.', control: 'checkbox', checked: false },
  render: p => <div style={{ width: '24rem' }}><UI.CheckboxTile key={String(p.checked)} {...P(p)} defaultChecked={!!p.checked} checked={undefined} /></div>,
  toProps: ({ checked, ...r }) => ({ ...r, checked: checked ? true : undefined, onChange: '{setChecked}' }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'checked', label: 'Value', options: [{ value: false, label: 'Unchecked' }, { value: true, label: 'Checked', description: 'Blue border and tint.' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  configurations: { title: 'Configurations', description: 'The control sits at the start (left) by default; with an icon it moves to the end so the icon leads. controlPosition overrides either way.', items: [
    { label: 'Icon', description: 'Featured icon tile; control at the end.', props: { icon: 'file-06' } },
    { label: 'Icon, control at start', description: 'controlPosition="start" with an icon.', props: { icon: 'file-06', controlPosition: 'start' } },
    { label: 'Control at end', description: 'controlPosition="end" without an icon.', props: { controlPosition: 'end' } },
    { label: 'Radio', description: 'One of a set (same name).', props: { control: 'radio', name: 'plan' } }] },
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'description', label: 'Description' }, sel('control', 'Control', [{ value: 'checkbox', label: 'Checkbox' }, { value: 'radio', label: 'Radio' }]), { kind: 'icon', prop: 'icon', label: 'Icon' }, sel('controlPosition', 'Control position', [{ value: 'start', label: 'Start (left)' }, { value: 'end', label: 'End (right)' }]), { kind: 'toggle', prop: 'checked', label: 'Checked' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }],
  usage: { anatomy: [['Control', 'Checkbox or radio: start by default, end when there is an icon (controlPosition overrides)'], ['Icon', 'Optional'], ['Title and description', 'Title semibold, description grey']], when: ['Choices that need a sentence of explanation'], whenNot: ['Short options: use Checkbox or RadioGroup'],
    dos: ['Make the whole tile clickable'], donts: ["Don't put links inside tiles"], accessibility: ['A real label wraps the input, so the whole tile toggles it'] },
};

export const DATA_MODELS: DocModel[] = [dataTable, modal, sidePanel, filtersPanel, accordion, card, formSection, tile];
