/**
 * The v2 component catalogue in atomic order. Status drives the docs nav:
 * ready = built, tested and documented; planned = specified, scheduled for a later batch.
 */
export type Level = 'atom' | 'molecule' | 'organism' | 'template' | 'pattern';
export interface CatalogItem { id: string; name: string; level: Level; batch: number; mui: string; status: 'ready' | 'planned'; flow?: string; }

const A = (id: string, name: string, mui: string): CatalogItem => ({ id, name, level: 'atom', batch: 2, mui, status: 'ready' });
/** Molecules built so far (batch 3 ships in three groups). */
const READY_MOLECULES = new Set(['field', 'text-field', 'select', 'date-picker', 'date-range-picker', 'time-picker', 'file-upload',
  'filter-chip', 'tag', 'dropdown-menu', 'split-button', 'tabs', 'segmented-control', 'breadcrumbs', 'pagination', 'stepper',
  'section-message', 'banner', 'inline-message', 'toast', 'empty-state', 'metric-card', 'detail-list', 'avatar-item', 'record-pager', 'change-summary', 'status-menu-button', 'period-navigator', 'segmented-progress', 'overlay', 'sparkline', 'gauge', 'number-field', 'chip-toggle', 'slider', 'list', 'simple-table', 'popover', 'date-time-picker']);
const M = (id: string, name: string, mui: string): CatalogItem => ({ id, name, level: 'molecule', batch: 3, mui, status: READY_MOLECULES.has(id) ? 'ready' : 'planned' });
/** Organisms built so far (batch 4 ships in three groups). */
const READY_ORGANISMS = new Set(['top-navigation', 'side-navigation', 'run-bar', 'page-header', 'filter-bar', 'table-toolbar',
  'data-table', 'modal', 'side-panel', 'filters-panel', 'accordion', 'card', 'form-section', 'checkbox-tile',
  'timeline', 'calendar', 'employee-picker', 'wizard', 'notification-center', 'check-preview',
  'bar-chart', 'line-chart', 'donut-chart', 'tree-view']);
const O = (id: string, name: string, mui: string): CatalogItem => ({ id, name, level: 'organism', batch: 4, mui, status: READY_ORGANISMS.has(id) ? 'ready' : 'planned' });
const T = (id: string, name: string): CatalogItem => ({ id, name, level: 'template', batch: 5, mui: 'Box layout', status: 'planned' });
const P = (id: string, name: string, flow: string): CatalogItem => ({ id, name, level: 'pattern', batch: 6, mui: 'Composition', status: 'planned', flow });

export const CATALOG: CatalogItem[] = [
  A('button', 'Button', 'Button'), A('icon-button', 'Icon button', 'IconButton'), A('checkbox', 'Checkbox', 'Checkbox + FormControlLabel'),
  A('radio', 'Radio group', 'RadioGroup + Radio'), A('toggle', 'Toggle', 'Switch'), A('badge', 'Badge', 'Chip'),
  A('avatar', 'Avatar', 'Avatar, AvatarGroup'), A('link', 'Link', 'Link'), A('spinner', 'Spinner', 'CircularProgress'), A('skeleton', 'Skeleton', 'Skeleton'),
  A('progress-bar', 'Progress bar', 'LinearProgress'), A('tooltip', 'Tooltip', 'Tooltip'), A('status-dot', 'Status dot', 'Custom'), A('divider', 'Divider', 'Divider'), A('featured-icon', 'Featured icon', 'Custom'),
  M('field', 'Field', 'FormControl'), M('text-field', 'Text field', 'OutlinedInput'), M('select', 'Select', 'Autocomplete'), M('date-picker', 'Date picker', 'MUI X DatePicker'),
  M('date-range-picker', 'Date range picker', 'MUI X DateRangePicker'), M('time-picker', 'Time picker', 'MUI X TimePicker'), M('file-upload', 'File upload', 'Custom'),
  M('filter-chip', 'Filter chip', 'Chip'), M('tag', 'Tag', 'Chip'), M('split-button', 'Split button', 'ButtonGroup + Menu'), M('segmented-control', 'Segmented control', 'ToggleButtonGroup'),
  M('tabs', 'Tabs', 'Tabs'), M('breadcrumbs', 'Breadcrumbs', 'Breadcrumbs'), M('pagination', 'Pagination', 'Pagination'), M('stepper', 'Stepper', 'Stepper'),
  M('section-message', 'Section message', 'Alert'), M('inline-message', 'Inline message', 'Button + Popover'), M('banner', 'Banner', 'Alert'), M('toast', 'Toast', 'Snackbar + Alert'), M('empty-state', 'Empty state', 'Custom'),
  M('metric-card', 'Metric card', 'Card'), M('detail-list', 'Detail list', 'Custom'), M('dropdown-menu', 'Dropdown menu', 'Menu'), M('avatar-item', 'Avatar item', 'Custom'),
  M('record-pager', 'Record pager', 'Custom'), M('change-summary', 'Change summary', 'Custom'), M('status-menu-button', 'Status menu button', 'Button + Menu'),
  M('overlay', 'Overlay', 'Backdrop'), M('number-field', 'Number field', 'Base UI NumberField'), M('chip-toggle', 'Chip toggle group', 'ToggleButtonGroup'), M('slider', 'Slider', 'Slider'), M('list', 'List', 'List'), M('simple-table', 'Simple table', 'Table'), M('popover', 'Popover', 'Popover'), M('date-time-picker', 'Date-time pickers', 'MUI X Pickers Pro'), M('sparkline', 'Sparkline', 'MUI X SparkLineChart'), M('gauge', 'Gauge', 'MUI X Gauge'), M('period-navigator', 'Period navigator', 'IconButton group'), M('segmented-progress', 'Segmented progress bar', 'Custom'),
  O('top-navigation', 'Top navigation', 'AppBar + Menu'), O('side-navigation', 'Side navigation', 'List + Collapse'), O('run-bar', 'Sub-navigation / run bar', 'Custom'),
  O('page-header', 'Page header', 'Custom'), O('filter-bar', 'Filter bar', 'Custom'), O('table-toolbar', 'Table toolbar and bulk bar', 'Custom'),
  O('data-table', 'Data table', 'MUI X DataGridPremium'), O('modal', 'Modal', 'Dialog'), O('side-panel', 'Side panel', 'Drawer'), O('filters-panel', 'Filters panel', 'Drawer + Checkbox'), O('accordion', 'Accordion', 'Accordion'),
  O('timeline', 'Timeline', 'Custom'), O('calendar', 'Calendar (month)', 'Custom'), O('employee-picker', 'Employee picker', 'Dialog + DataGridPremium'), O('wizard', 'Wizard', 'Stepper + Buttons'),
  O('form-section', 'Form section', 'Custom'), O('card', 'Card', 'Card'), O('checkbox-tile', 'Checkbox tile', 'Checkbox + ButtonBase'), O('notification-center', 'Notification center', 'Popover'),
  O('check-preview', 'Check preview', 'Custom'), O('bar-chart', 'Bar chart', 'MUI X Charts'), O('line-chart', 'Line chart', 'MUI X Charts'), O('donut-chart', 'Donut chart', 'MUI X Charts'), O('tree-view', 'Tree view', 'MUI X Tree View Pro'),
  T('app-shell', 'App shell'), T('list-page', 'List page'), T('settings-page', 'Settings page'), T('report-page', 'Report page'), T('run-page', 'Run page'), T('wizard-page', 'Wizard page'), T('dashboard', 'Dashboard'),
  P('payroll-dashboard', 'Payroll dashboard', 'Payroll V3'), P('review-payroll', 'Review payroll', 'Payroll V3'), P('employee-drawer', 'Employee drawer', 'Payroll V3'), P('push-to-payroll', 'Push to payroll', 'Payroll V3'),
  P('vacation-pay', 'Vacation pay settings', 'Settings'), P('holiday-calendar', 'Holiday calendar', 'Settings'), P('assign-pay-group', 'Assign pay group', 'Settings'), P('time-off', 'Time off requests', 'Settings'),
  P('general-ledger', 'General ledger report', 'Reports'), P('gl-readiness', 'GL readiness', 'Reports'), P('tax-center', 'Tax center', 'Reports'),
  P('union-agent', 'Union agent', 'Workflows'), P('recurring-earnings', 'Recurring earnings', 'Workflows'), P('employee-picker-flow', 'Employee selection', 'Workflows'), P('bank-accounts', 'Bank accounts', 'Workflows'),
];
export const LEVELS: Array<[Level, string, string]> = [
  ['atom', 'Atoms', 'Single-purpose controls and indicators. Each wraps one MUI component or is a small custom element.'],
  ['molecule', 'Molecules', 'Small groups of atoms that work as a unit: fields, chips, tabs, messages.'],
  ['organism', 'Organisms', 'Complete interface sections: navigation, tables, modals, panels, wizards.'],
  ['template', 'Templates', 'Page frames with fixed widths, padding and backgrounds. Every screen starts from one.'],
  ['pattern', 'Patterns', 'Faithful rebuilds of real Lumber screens, made only from the layers above.'],
];
