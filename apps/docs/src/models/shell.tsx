import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
const Full = ({ children, w }: { children: React.ReactNode; w?: string }) => <div style={{ width: w ?? '100%', minWidth: w ? undefined : '40rem' }}>{children}</div>;

const NAV: UI.TopNavItem[] = [{ id: 'home', label: 'Home' }, { id: 'people', label: 'People' }, { id: 'time', label: 'Time', children: [{ id: 'timesheets', label: 'Timesheets' }, { id: 'timeoff', label: 'Time off' }] },
  { id: 'pay', label: 'Pay', children: [{ id: 'runs', label: 'Payroll runs' }, { id: 'history', label: 'Pay history' }] }, { id: 'reports', label: 'Reports' }];
const ACTIONS: UI.TopNavAction[] = [{ id: 'bell', icon: 'bell', label: 'Notifications', count: 3 }, { id: 'settings', icon: 'settings', label: 'Settings' }];
function TopNavDemo(p: Props) { const [a, setA] = useState('runs'); return <Full w={p.narrow ? '30rem' : '64rem'}><UI.TopNavigation logo={<UI.Logo />} items={NAV} actions={ACTIONS} activeId={a} onNavigate={setA} {...P(p)} /></Full>; }
const topNav: DocModel = {
  id: 'top-navigation', wide: true, name: 'Top navigation', level: 'organism', component: 'TopNavigation', exports: ['TopNavigation', 'Logo', 'TopNavItem', 'TopNavAction'], api: ['TopNavigationProps', 'TopNavItem', 'TopNavAction'],
  description: 'The grey bar at the top of every page: logo, product sections (with flyouts), and notifications and settings. It folds into a menu on narrow screens.',
  mui: 'Custom header + DropdownMenu', figma: { page: 'Application navigation', node: '82:1862' },
  defaults: { collapseBelow: 'md' },
  render: p => <TopNavDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ narrow: _n, ...r }) => ({ ...r, logo: '{<Logo />}', items: '{sections}', actions: '{actions}', activeId: '{current}', onNavigate: '{navigate}' }),
  matrices: [{ id: 'states', title: 'Item states', description: 'Hover and focus on the first item; "Pay" is active (a flyout item is the current page).', rows: { prop: 'narrow', label: 'Width', options: [{ value: false, label: 'Wide', description: 'Items in the bar.' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] }, transpose: true }],
  configurations: { title: 'Configurations', items: [{ label: 'Collapsed', description: 'Below collapseBelow the items move into a menu button.', props: { narrow: true } }] },
  playground: [sel('collapseBelow', 'Collapse below', [{ value: 'sm', label: 'sm · 36rem' }, { value: 'md', label: 'md · 56rem' }, { value: 'lg', label: 'lg · 76rem' }]), { kind: 'toggle', prop: 'narrow', label: 'Narrow (30rem)' }],
  usage: { anatomy: [['Logo', 'Lumber mark and wordmark, 1.875rem tall'], ['Sections', 'Buttons; flyouts for groups'], ['Actions', 'Notifications (count), Settings'], ['Menu', 'Narrow screens']], when: ['Every product page, once'],
    dos: ['Keep sections to six or fewer', 'Mark the section of the current page as active'], donts: ["Don't put page actions in the top bar"],
    accessibility: ['nav aria-label="Main"; the current section has aria-current="page"', 'Counts are part of the button name ("Notifications, 3 new")'] },
  conflicts: [{ item: 'Bar', figma: 'White header with grey text', product: 'Grey #5e5e5e bar with white type, 4.5rem', kept: 'Product' }],
};

const SECTIONS: UI.SideNavSection[] = [
  { title: 'Company', items: [{ id: 'profile', label: 'Company profile' }, { id: 'locations', label: 'Locations' }, { id: 'banks', label: 'Bank accounts' }] },
  { title: 'Time off', items: [{ id: 'vacation', label: 'Vacation pay' }, { id: 'holidays', label: 'Holiday calendar' }, { id: 'requests', label: 'Time off requests' }] },
];
const REPORTS: UI.SideNavSection[] = [
  { title: 'Timesheet reports', collapsible: true, items: [{ id: 'hours', label: 'Hours by employee' }, { id: 'certified', label: 'Certified payroll' }] },
  { title: 'Payroll reports', collapsible: true, items: [{ id: 'gl', label: 'General ledger' }, { id: 'register', label: 'Payroll register' }, { id: 'tax', label: 'Tax liability' }] },
];
const sideNav: DocModel = {
  id: 'side-navigation', name: 'Side navigation', level: 'organism', component: 'SideNavigation', exports: ['SideNavigation', 'SideNavSection', 'SideNavItem'], api: ['SideNavigationProps', 'SideNavSection', 'SideNavItem'],
  description: 'Sections of a settings area (neutral rail) or a report list (brand, with search and collapsible groups).',
  mui: 'List + ListItemButton + Collapse', figma: { page: 'Application navigation', note: 'Sidebar' },
  defaults: { variant: 'neutral' },
  render: p => { const reports = p.variant === 'brand'; return <div style={{ height: reports ? '26rem' : 'auto' }}><UI.SideNavigation sections={reports ? REPORTS : SECTIONS} defaultValue={reports ? 'gl' : 'vacation'} searchable={reports} {...P(p)} /></div>; },
  toProps: r => ({ ...r, sections: '{sections}', value: '{current}', onChange: '{navigate}' }),
  matrices: [{ id: 'variants', title: 'Variant × state', description: 'Hover and focus on the first unselected item.', rows: { prop: 'variant', label: 'Variant', options: [
    { value: 'neutral', label: 'Neutral', description: 'Settings rail: grey active item.' }, { value: 'brand', label: 'Brand', description: 'Reports: search, collapsible groups, blue active item with a left bar.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Configurations', items: [{ label: 'Bordered rail', description: 'Settings pages: 15rem with a right border and page padding.', props: { bordered: true } }] },
  playground: [sel('variant', 'Variant', [{ value: 'neutral', label: 'Neutral' }, { value: 'brand', label: 'Brand' }]), { kind: 'toggle', prop: 'searchable', label: 'Search' }, { kind: 'toggle', prop: 'bordered', label: 'Bordered' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: { anatomy: [['Search', 'Optional'], ['Section title', 'Plain or a collapsible toggle'], ['Item', 'Label and optional description'], ['Active', 'Grey (neutral) or blue with a left bar (brand)']],
    when: ['Settings areas and report catalogues'], whenNot: ['Top-level product sections: use TopNavigation'], dos: ['Keep labels to the page title'], donts: ["Don't nest more than one level"],
    accessibility: ['nav with a label; the current item has aria-current="page"', 'Collapsible titles are buttons with aria-expanded'] },
  conflicts: [{ item: 'Active item', figma: 'Grey fill', product: 'Settings grey; reports #d1e0ff with a 0.1875rem blue bar', kept: 'Both, as variants' }],
};

const subNav: DocModel = {
  id: 'run-bar', wide: true, name: 'Sub-navigation', level: 'organism', component: 'SubNavigation', exports: ['SubNavigation'], api: ['SubNavigationProps'],
  description: 'The grey sticky bar on payroll run and lifecycle pages: a back link, the run’s progress in the centre, and the page actions.',
  mui: 'Custom', defaults: { size: 'lg' },
  render: p => { const { m, ...r } = p as { m?: boolean }; return <Full><UI.SubNavigation back={{ label: 'Validation', onClick: () => {} }} center={<UI.Stepper steps={[{ id: 'd', label: 'Draft' }, { id: 's', label: 'Submitted' }, { id: 'p', label: 'Paid' }]} current={1} />}
    meta={m ? { title: 'Pay date Oct 30', subtitle: 'Weekly field crew' } : undefined} actions={<><UI.Button hierarchy="secondary-gray">Export</UI.Button><UI.Button>Submit payroll</UI.Button></>} {...P(r)} /></Full>; },
  toProps: ({ m, ...r }) => ({ ...r, back: '{{ label: "Validation", onClick: back }}', center: '{<Stepper steps={steps} current={1} />}', meta: m ? '{{ title: "Pay date Oct 30", subtitle: "Weekly field crew" }}' : undefined, actions: '{<Button>Submit payroll</Button>}' }),
  matrices: [{ id: 'sizes', title: 'Sizes', description: 'Below 92.5rem wide the back link collapses to an icon button, as here.', rows: { prop: 'size', label: 'Size', options: [{ value: 'lg', label: 'lg · 4rem', description: 'Payroll run pages.' }, { value: 'md', label: 'md · 3.5rem', description: 'Lifecycle flows (Union agent).' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Configurations', items: [{ label: 'With meta', description: 'Pay date and group before the actions.', props: { m: true } }] },
  playground: [sel('size', 'Size', [{ value: 'lg', label: 'lg' }, { value: 'md', label: 'md' }]), { kind: 'toggle', prop: 'm', label: 'Meta' }],
  usage: { anatomy: [['Back', '"‹ Validation"; icon button below 92.5rem'], ['Centre', 'Stepper or status'], ['Meta', 'Optional two lines'], ['Actions', 'Primary last']],
    when: ['Multi-step pages that belong to one run or flow'], dos: ['Stick it under the top bar (stickyTop="4.5rem")'], donts: ["Don't repeat the page title in the bar"],
    accessibility: ['A labelled region; the back button keeps its name when it collapses to an icon'] },
  conflicts: [{ item: 'Height', figma: 'No component', product: '4rem (run) and 3.5rem (lifecycle)', kept: 'Both, as sizes' }],
};

const pageHeader: DocModel = {
  id: 'page-header', wide: true, name: 'Page header', level: 'organism', component: 'PageHeader', exports: ['PageHeader'], api: ['PageHeaderProps'],
  description: 'The top of a page: breadcrumb or back button, title with a status, description, actions and tabs.',
  mui: 'Custom', figma: { page: 'Page headers', node: '185:2718' },
  defaults: { title: 'Vacation pay', description: 'Set how vacation pay accrues and pays out for each pay group.', size: 'large' },
  render: p => { const { st, act, tb, crumb, back, ...r } = p as { st?: boolean; act?: boolean; tb?: boolean; crumb?: boolean; back?: boolean };
    return <Full><UI.PageHeader {...P(r)} status={st ? <UI.StatusBadge status="active" /> : undefined} breadcrumb={crumb ? [{ label: 'Settings' }, { label: 'Time off' }, { label: 'Vacation pay' }] : undefined}
      onBack={back ? () => {} : undefined} actions={act ? <><UI.Button hierarchy="secondary-gray">Cancel</UI.Button><UI.Button>Save</UI.Button></> : undefined}
      tabs={tb ? <UI.Tabs type="underline" label="Sections" items={[{ id: 'p', label: 'Policies' }, { id: 'a', label: 'Assignments', count: 12 }, { id: 'h', label: 'History' }]} /> : undefined} /></Full>; },
  toProps: ({ st, act, tb, crumb, back, ...r }) => ({ ...r, status: st ? '{<StatusBadge status="active" />}' : undefined, breadcrumb: crumb ? '{crumbs}' : undefined, onBack: back ? '{goBack}' : undefined, actions: act ? '{<Button>Save</Button>}' : undefined, tabs: tb ? '{<Tabs … />}' : undefined }),
  matrices: [{ id: 'sizes', title: 'Size × content', rows: { prop: 'size', label: 'Size', options: [{ value: 'large', label: 'Large', description: '1.875rem: top-level lists and settings.' }, { value: 'medium', label: 'Medium', description: '1.5rem: detail and flow pages.' }] },
    cols: { kind: 'prop', prop: 'act', label: 'Content', options: [{ value: false, label: 'Title and description' }, { value: true, label: 'Status, actions, tabs', props: { st: true, tb: true } }] } }],
  configurations: { title: 'Configurations', items: [{ label: 'Breadcrumb', description: 'Nested settings pages.', props: { crumb: true } }, { label: 'Back button', description: 'Detail pages opened from a list.', props: { back: true, size: 'medium', title: 'Olivia Rhye' } }, { label: 'Divider', description: 'Settings pages.', props: { divider: true } }] },
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'description', label: 'Description' }, sel('size', 'Size', [{ value: 'large', label: 'Large' }, { value: 'medium', label: 'Medium' }]),
    { kind: 'toggle', prop: 'st', label: 'Status' }, { kind: 'toggle', prop: 'act', label: 'Actions' }, { kind: 'toggle', prop: 'tb', label: 'Tabs' }, { kind: 'toggle', prop: 'crumb', label: 'Breadcrumb' }, { kind: 'toggle', prop: 'back', label: 'Back button' }, { kind: 'toggle', prop: 'divider', label: 'Divider' }],
  usage: { anatomy: [['Breadcrumb or back', 'Optional'], ['Title', 'h1; status badge beside it'], ['Description', 'Up to 45rem'], ['Actions', 'Primary last'], ['Tabs', 'Optional']], when: ['Every page, once'],
    dos: ['Use large on top-level and settings pages, medium on detail pages'], donts: ["Don't put more than three actions; move the rest to a menu"], accessibility: ['The title is the page’s only h1'] },
};

const GROUPS: UI.FilterOption[] = [{ value: 'weekly', label: 'Weekly field crew' }, { value: 'biweekly', label: 'Biweekly office' }, { value: 'monthly', label: 'Monthly salaried' }];
const DEPTS: UI.FilterOption[] = ['Carpentry', 'Concrete', 'Electrical', 'Plumbing', 'Site management'].map(d => ({ value: d.toLowerCase(), label: d }));
const UNIONS: UI.FilterOption[] = [{ value: 'c22', label: 'Carpenters Local 22' }, { value: 'l300', label: 'Laborers Local 300' }, { value: 'ibew6', label: 'IBEW Local 6' }, { value: 'none', label: 'Non-union' }];
function FilterDemo(p: Props) { const { more, ...rest } = p as { more?: boolean }; p = rest; const [q, setQ] = useState(''); const [pg, setPg] = useState<string[]>(['weekly']); const [dp, setDp] = useState<string[]>([]); const [un, setUn] = useState<string[]>([]);
  const n = [pg, dp, un].filter(x => x.length).length;
  return <Full><UI.FilterBar search={{ value: q, onChange: setQ, placeholder: 'Search employees' }} appliedCount={n} onResetAll={() => { setPg([]); setDp([]); setUn([]); }} {...P(p)} onMoreFilters={more ? () => {} : undefined}
    actions={<UI.Button hierarchy="secondary-gray" size="sm" leadingIcon="download">Export</UI.Button>}>
    <UI.FilterChip label="Pay group" options={GROUPS} selected={pg} onChange={setPg} />
    <UI.FilterChip label="Department" options={DEPTS} multiple selected={dp} onChange={setDp} />
    <UI.FilterChip label="Union" options={UNIONS} multiple selected={un} onChange={setUn} /></UI.FilterBar></Full>; }
const filterBar: DocModel = {
  id: 'filter-bar', wide: true, name: 'Filter bar', level: 'organism', component: 'FilterBar', exports: ['FilterBar'], api: ['FilterBarProps'],
  description: 'Search, filter chips with Reset all, and actions above a table or list. Can collapse behind a "Filters · N" toggle.',
  mui: 'Custom (SearchField + FilterChipGroup)', defaults: {},
  render: p => <FilterDemo key={JSON.stringify(p)} {...p} />,
  configurations: { title: 'Configurations', items: [{ label: 'More filters', description: 'onMoreFilters: a link after the chips opens the FiltersPanel with every category (timesheets, payroll run).', props: { more: true } }] },
  toProps: ({ more, ...r }) => ({ ...r, onMoreFilters: more ? '{() => setPanelOpen(true)}' : undefined, search: '{{ value, onChange, placeholder: "Search employees" }}', appliedCount: '{1}', onResetAll: '{reset}', actions: '{<Button>Export</Button>}', children: undefined }),
  matrices: [{ id: 'modes', title: 'Modes', rows: { prop: 'collapsible', label: 'Mode', options: [{ value: false, label: 'Open', description: 'Chips always visible (default).' }, { value: true, label: 'Collapsible', description: 'Chips behind "Filters · N" (product option 2).', props: { defaultExpanded: false } }] }, cols: { kind: 'state', states: ['default'] } }],
  playground: [{ kind: 'toggle', prop: 'collapsible', label: 'Collapsible' }, { kind: 'toggle', prop: 'defaultExpanded', label: 'Start expanded' }, { kind: 'toggle', prop: 'more', label: 'More filters' }],
  usage: { anatomy: [['Search', '20rem'], ['Filters toggle', 'Funnel icon and applied count; blue once filters apply'], ['Chips', 'FilterChips with options: each opens its menu first, then applies the choice'], ['Actions', 'Right']], when: ['Above tables and lists that people narrow down'],
    dos: ['Order chips by how often they are used'], donts: ["Don't put more than six chips; group the rest"], accessibility: ['role="search"; the toggle has aria-expanded'] },
};

function ToolbarDemo(p: Props) { const [n, setN] = useState(Number(p.sel ?? 0)); return <Full><div style={{ border: '1px solid var(--lds-color-border-bold)', borderRadius: 'var(--lds-radius-large)', overflow: 'hidden' }}>
  <UI.TableToolbar title="Employees" selectedCount={n} onClearSelection={() => setN(0)} noun="employees" start={<UI.SearchField aria-label="Search employees" placeholder="Search employees" />}
    end={<><UI.SegmentedControl label="Show" items={[{ value: 'all', label: 'All' }, { value: 'flag', label: 'Flagged', count: 3 }]} /><UI.IconButton icon="download" label="Export" hierarchy="secondary-gray" size="sm" /></>}
    bulkActions={<><UI.Button hierarchy="secondary-gray" size="sm">Assign pay group</UI.Button><UI.Button size="sm">Approve</UI.Button></>} />
  <div style={{ padding: '1.5rem', color: 'var(--lds-color-text-subtlest)' }}>Table rows…</div></div></Full>; }
const tableToolbar: DocModel = {
  id: 'table-toolbar', wide: true, name: 'Table toolbar and bulk bar', level: 'organism', component: 'TableToolbar', exports: ['TableToolbar', 'BulkActionBar'], api: ['TableToolbarProps', 'BulkActionBarProps'],
  description: 'The row above a table: title, search and view switches, and table actions. While rows are selected it turns into the bulk action bar.',
  mui: 'Custom (role=toolbar)', defaults: { sel: 0 },
  render: p => <ToolbarDemo key={String(p.sel)} {...p} />,
  toProps: ({ sel, ...r }) => ({ ...r, title: 'Employees', start: '{<SearchField … />}', end: '{…}', selectedCount: Number(sel) ? '{selected.length}' : undefined, onClearSelection: '{clear}', bulkActions: '{<Button>Approve</Button>}' }),
  matrices: [{ id: 'modes', title: 'Modes', rows: { prop: 'sel', label: 'Selection', options: [{ value: 0, label: 'No selection', description: 'Title, search, view and actions.' }, { value: 3, label: '3 selected', description: 'Bulk bar: count, Clear, bulk actions.' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Floating bulk bar', items: [{ label: 'Floating', description: 'For long pages where the toolbar scrolls away: dark bar fixed at the bottom.', props: {}, render: () => <div style={{ position: 'relative', height: '4rem', width: '30rem' }}><div style={{ position: 'absolute', inset: 0, transform: 'translateZ(0)' }}><UI.BulkActionBar floating count={3} noun="employees" onClear={() => {}} actions={<UI.Button size="sm">Approve</UI.Button>} /></div></div>, code: '<BulkActionBar floating count={3} onClear={clear} actions={…} />' }] },
  playground: [sel('sel', 'Selected rows', [{ value: 0, label: '0' }, { value: 3, label: '3' }])],
  usage: { anatomy: [['Title', 'Optional'], ['Start', 'Search, segmented control'], ['End', 'Export, settings'], ['Bulk bar', 'Count, Clear, actions']], when: ['Every data table card'],
    dos: ['Keep bulk actions to the ones that apply to every selected row'], donts: ["Don't hide Clear"], accessibility: ['role="toolbar"; the bulk bar announces the count politely'] },
};

export const SHELL_MODELS: DocModel[] = [topNav, sideNav, subNav, pageHeader, filterBar, tableToolbar];
