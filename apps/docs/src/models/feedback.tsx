import React, { useState } from 'react';
import * as UI from '../../../../packages/ui/src';
import type { DocModel, Opt, Props } from '../doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options, not by TS
const P = (p: Props): any => p;
const sel = (prop: string, label: string, options: Opt[]) => ({ kind: 'select' as const, prop, label, options });
const APPEAR: Opt[] = [
  { value: 'information', label: 'Information', description: 'Neutral news: a new rule, a scheduled change.' }, { value: 'success', label: 'Success', description: 'Something finished well.' },
  { value: 'warning', label: 'Warning', description: 'Needs attention, does not block.' }, { value: 'error', label: 'Error', description: 'Blocks progress; says how to fix it.' },
  { value: 'discovery', label: 'Discovery', description: 'Something new or unusual to explore.' }, { value: 'neutral', label: 'Neutral', description: 'Context with no urgency.' },
];
/** Sample width in rem; 0 fills the cell (with a 28rem floor). */
const W = (n: React.ReactNode, w = 36) => <div style={w ? { width: `${w}rem`, maxWidth: '100%' } : { width: '100%', minWidth: '28rem' }}>{n}</div>;

const sectionMessage: DocModel = {
  id: 'section-message', name: 'Section message', level: 'molecule', component: 'SectionMessage', exports: ['SectionMessage', 'MESSAGE_ICON', 'MessageAppearance'], api: ['SectionMessageProps'],
  description: 'A tinted message about one section of a page: what happened and what to do. Errors are announced immediately.',
  mui: 'Alert + AlertTitle', figma: { page: 'Alerts & notifications', node: '176:4256', note: 'Alerts' },
  defaults: { appearance: 'information', title: 'Changes apply from the next pay period', children: 'Overtime now starts after 40 hours a week for every union crew.' },
  childrenProp: 'children',
  render: p => { const { act, dismiss, ...r } = p as { act?: boolean; dismiss?: boolean }; return W(<UI.SectionMessage {...P(r)} onDismiss={dismiss ? () => {} : undefined} actions={act ? <><UI.Button hierarchy="link-gray" size="sm">Dismiss</UI.Button><UI.Button hierarchy="link-color" size="sm">View changes</UI.Button></> : undefined} />); },
  toProps: ({ act, dismiss, ...r }) => ({ ...r, actions: act ? '{<Button hierarchy="link-color">View changes</Button>}' : undefined, onDismiss: dismiss ? '{dismiss}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearances', rows: { prop: 'appearance', label: 'Appearance', options: APPEAR }, cols: { kind: 'prop', prop: 'act', label: 'Content', options: [{ value: false, label: 'Text' }, { value: true, label: 'With actions and close', props: { dismiss: true } }] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Text only', description: 'No title for short messages.', props: { title: undefined, children: 'Timesheets for this week are locked.' } },
    { label: 'Title only', description: 'When the title says it all.', props: { children: undefined, appearance: 'success', title: 'All timesheets approved' } },
  ] },
  playground: [sel('appearance', 'Appearance', APPEAR), { kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'children', label: 'Text' }, { kind: 'toggle', prop: 'act', label: 'Actions' }, { kind: 'toggle', prop: 'dismiss', label: 'Close button' }],
  usage: {
    anatomy: [['Featured icon', 'Glyph with two faint rings'], ['Title', '600 weight, optional'], ['Text', '500 weight'], ['Actions', 'Link buttons, optional'], ['Close', 'Optional']],
    when: ['A message about one section: a form, a table, a card'], whenNot: ['The whole page: use Banner', 'After an action: use Toast', 'One field: use the field’s error'],
    dos: ['Say what to do next', 'Use error only when something blocks progress'], donts: ["Don't stack several messages; combine them", "Don't use colour alone; the icon carries meaning too"],
    accessibility: ['Errors use role="alert"; others role="status"', 'The close button is named "Dismiss"'],
  },
  conflicts: [{ item: 'Look', figma: 'White card with coloured icon', product: 'Tinted fill and border per appearance (v1.2)', kept: 'Product' }],
};

const banner: DocModel = {
  id: 'banner', name: 'Banner', level: 'molecule', component: 'Banner', exports: ['Banner', 'BannerCarousel'], api: ['BannerProps', 'BannerCarouselProps'],
  description: 'A page-level notice in a single row at the top of a page or panel, with up to two actions. BannerCarousel holds several in one slot.',
  mui: 'Custom', figma: { page: 'Alerts & notifications', node: '176:4256', note: 'Single-row alerts' },
  defaults: { appearance: 'information', title: 'Payroll for Oct 15 is due tomorrow', children: 'Approve timesheets by 5 PM PT to pay on time.' }, childrenProp: 'children',
  render: p => { const { act, dismiss, ...r } = p as { act?: boolean; dismiss?: boolean }; return W(<UI.Banner {...P(r)} actions={act ? [{ label: 'Dismiss', onClick: () => {} }, { label: 'Review', onClick: () => {}, primary: true }] : undefined} onDismiss={dismiss ? () => {} : undefined} />, 0); },
  toProps: ({ act, dismiss, ...r }) => ({ ...r, actions: act ? '{[{ label: "Review", onClick: review, primary: true }]}' : undefined, onDismiss: dismiss ? '{dismiss}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearances', rows: { prop: 'appearance', label: 'Appearance', options: APPEAR.filter(a => a.value !== 'discovery') }, cols: { kind: 'prop', prop: 'act', label: 'Content', options: [{ value: false, label: 'Text' }, { value: true, label: 'Actions and close', props: { dismiss: true } }] } }],
  configurations: { title: 'Carousel', items: [
    { label: 'Banner carousel', description: 'Several notices in one slot; the next peeks in. Auto-advance pauses on hover and focus and is off with reduced motion.', props: {},
      render: () => W(<UI.BannerCarousel><UI.Banner title="Payroll for Oct 15 is due tomorrow" /><UI.Banner appearance="warning" title="3 employees are missing tax forms" /><UI.Banner appearance="success" title="Q3 filings submitted" /></UI.BannerCarousel>, 52),
      code: '<BannerCarousel>\n  <Banner title="…" />\n  <Banner appearance="warning" title="…" />\n</BannerCarousel>' },
  ] },
  playground: [sel('appearance', 'Appearance', APPEAR.filter(a => a.value !== 'discovery')), { kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'children', label: 'Text' }, { kind: 'toggle', prop: 'act', label: 'Actions' }, { kind: 'toggle', prop: 'dismiss', label: 'Close button' }],
  usage: {
    anatomy: [['Icon', 'In a tinted halo'], ['Title and text', 'One or two lines'], ['Actions', 'Up to two'], ['Close', 'Optional']],
    when: ['Something about the whole page or account: deadlines, outages, missing setup'], whenNot: ['A single section: use SectionMessage'],
    dos: ['One banner per page; use BannerCarousel for more'], donts: ["Don't use banners for marketing inside payroll flows"],
    accessibility: ['Errors use role="alert"', 'The carousel has previous and next buttons and announces "2 of 3"'],
  },
};

const inlineMessage: DocModel = {
  id: 'inline-message', name: 'Inline message', level: 'molecule', component: 'InlineMessage', exports: ['InlineMessage'], api: ['InlineMessageProps'],
  description: 'An icon, with optional short text, that opens the detail in a small popup. For table cells and next to values.',
  mui: 'Custom button + Popover', defaults: { appearance: 'warning', title: '2 warnings', children: 'Overtime is over 20 hours this week. Rate differs from the pay group.' }, childrenProp: 'children',
  render: p => <UI.InlineMessage {...P(p)} />,
  matrices: [{ id: 'states', title: 'Appearance × state', rows: { prop: 'appearance', label: 'Appearance', options: APPEAR.filter(a => ['information', 'success', 'warning', 'error'].includes(String(a.value))) }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Configurations', items: [{ label: 'Icon only', description: 'Dense table cells; the icon is named "Warning: show details".', props: { title: undefined } }] },
  playground: [sel('appearance', 'Appearance', APPEAR.filter(a => ['information', 'success', 'warning', 'error'].includes(String(a.value)))), { kind: 'text', prop: 'title', label: 'Short text' }, { kind: 'text', prop: 'children', label: 'Detail' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: { anatomy: [['Icon', 'Semantic colour'], ['Short text', 'Optional'], ['Popup', 'The detail, on click']], when: ['Flags inside table cells and next to values'], whenNot: ['Messages people must read: use SectionMessage'],
    dos: ['Keep the short text to a count or two words'], donts: ["Don't hide blocking errors in a popup"], accessibility: ['A real button with aria-expanded; the popup is a labelled dialog'] },
};

function ToastDemo() { const t = UI.useToast(); return <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
  <UI.Button size="sm" hierarchy="secondary-gray" onClick={() => t.show({ title: 'Pay group assigned', description: '12 employees moved to Weekly field crew.', actions: [{ label: 'Undo', onClick: () => {} }] })}>Success</UI.Button>
  <UI.Button size="sm" hierarchy="secondary-gray" onClick={() => t.show({ appearance: 'error', title: 'Could not push to payroll', description: 'Try again in a minute.' })}>Error</UI.Button>
  <UI.Button size="sm" hierarchy="secondary-gray" onClick={() => { t.show({ id: 'up', appearance: 'loading', title: 'Pushing 24 timesheets…' }); setTimeout(() => t.show({ id: 'up', title: '24 timesheets pushed' }), 1500); }}>Loading → success</UI.Button>
</div>; }
const toast: DocModel = {
  id: 'toast', name: 'Toast', level: 'molecule', component: 'Toast', exports: ['useToast', 'ToastProvider', 'Toast', 'ToastOptions'], api: ['ToastOptions'],
  description: 'Feedback after an action, top right. Closes by itself (errors stay longer; loading stays until replaced). Show with useToast().',
  mui: 'Custom stack (role=status / alert)', figma: { page: 'Alerts & notifications', note: 'Notifications' },
  defaults: { appearance: 'success', title: 'Pay group assigned', description: '12 employees moved to Weekly field crew.' },
  render: p => { const { act, ...r } = p as { act?: boolean }; return <div style={{ width: '25rem' }}><UI.Toast {...P(r)} actions={act ? [{ label: 'Undo', onClick: () => {} }, { label: 'View', onClick: () => {} }] : undefined} onClose={() => {}} /></div>; },
  toProps: ({ act, ...r }) => ({ ...r, actions: act ? '{[{ label: "Undo", onClick: undo }]}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearances', rows: { prop: 'appearance', label: 'Appearance', options: [
    { value: 'success', label: 'Success', description: 'Past tense: "Pay group assigned". 5s.' }, { value: 'error', label: 'Error', description: 'What failed and what to do. 8s.' },
    { value: 'warning', label: 'Warning', description: 'Done, with a caveat.' }, { value: 'information', label: 'Information', description: 'Neutral news.' },
    { value: 'loading', label: 'Loading', description: 'Stays until replaced by the same id.' }] }, cols: { kind: 'prop', prop: 'act', label: 'Content', options: [{ value: false, label: 'Text' }, { value: true, label: 'With actions' }] } }],
  configurations: { title: 'Live', items: [{ label: 'useToast()', description: 'Press to show real toasts in the top-right stack.', props: {}, render: () => <ToastDemo />,
    code: "const toast = useToast();\ntoast.show({ title: 'Pay group assigned', actions: [{ label: 'Undo', onClick: undo }] });\n// loading → success: reuse the id\ntoast.show({ id: 'push', appearance: 'loading', title: 'Pushing…' });\ntoast.show({ id: 'push', title: 'Pushed' });" }] },
  playground: [sel('appearance', 'Appearance', ['success', 'error', 'warning', 'information', 'loading'].map(v => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }))), { kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'description', label: 'Description' }, { kind: 'toggle', prop: 'act', label: 'Actions' }],
  usage: {
    anatomy: [['Icon', 'Featured icon, or spinner while loading'], ['Title', 'One line, past tense'], ['Description', 'Optional'], ['Actions', 'Undo, View'], ['Close', 'Always, except loading']],
    when: ['Confirming an action people just took'], whenNot: ['Errors people must fix on the page: use SectionMessage or the field error'],
    dos: ['Offer Undo for reversible actions', 'Replace a loading toast with its result'], donts: ["Don't show more than four at once", "Don't put long text in a toast"],
    accessibility: ['The stack is an aria-live region; errors use role="alert"', 'Toasts never take focus'],
  },
};

const emptyState: DocModel = {
  id: 'empty-state', name: 'Empty state', level: 'molecule', component: 'EmptyState', exports: ['EmptyState'], api: ['EmptyStateProps'],
  description: 'Says what is empty and what to do next: plain text inside tables, or a dashed box with a featured icon for an empty section.',
  mui: 'Custom', figma: { page: 'Empty states', node: '1172:31' },
  defaults: { title: 'No holidays yet', description: 'Add the holidays your company observes so pay rules can apply them.', appearance: 'boxed', icon: 'calendar' },
  render: p => { const { act, ...r } = p as { act?: boolean }; return W(<UI.EmptyState {...P(r)} action={act ? <><UI.Button hierarchy="secondary-gray">Import</UI.Button><UI.Button leadingIcon="plus">Add holiday</UI.Button></> : undefined} />, 40); },
  toProps: ({ act, ...r }) => ({ ...r, action: act ? '{<Button leadingIcon="plus">Add holiday</Button>}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearance × content', rows: { prop: 'appearance', label: 'Appearance', options: [{ value: 'boxed', label: 'Boxed', description: 'Empty page section or panel.' }, { value: 'plain', label: 'Plain', description: 'Inside a table body or list.' }] },
    cols: { kind: 'prop', prop: 'act', label: 'Content', options: [{ value: false, label: 'Text' }, { value: true, label: 'With actions' }] } }],
  configurations: { title: 'Configurations', items: [{ label: 'Start aligned', description: 'Inside narrow panels.', props: { align: 'start', appearance: 'plain' } }, { label: 'No results', description: 'After a search or filter.', props: { appearance: 'plain', title: 'No employees match', description: 'Try another name or clear the filters.' } }] },
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'description', label: 'Description' }, sel('appearance', 'Appearance', [{ value: 'boxed', label: 'Boxed' }, { value: 'plain', label: 'Plain' }]), sel('align', 'Align', [{ value: 'center', label: 'Center' }, { value: 'start', label: 'Start' }]), { kind: 'icon', prop: 'icon', label: 'Icon' }, { kind: 'toggle', prop: 'act', label: 'Actions' }],
  usage: { anatomy: [['Icon', 'Featured tile (boxed)'], ['Title', 'What is empty'], ['Description', 'What to do next'], ['Actions', 'One or two buttons']], when: ['Nothing to show yet, or no results'], whenNot: ['Loading: use Skeleton'],
    dos: ['Name the thing that is empty', 'Offer the action that fills it'], donts: ["Don't blame people (\"You have not…\")"], accessibility: ['role="status" so the change is announced after a search'] },
  conflicts: [{ item: 'Illustration', figma: 'Featured icon in concentric rings + two buttons', product: 'Dashed box and icon tile (v1.2)', kept: 'Product box, Figma featured icon tile' }],
};

const metricCard: DocModel = {
  id: 'metric-card', name: 'Metric card', level: 'molecule', component: 'MetricCard', exports: ['MetricCard', 'MetricCardGroup'], api: ['MetricCardProps', 'MetricCardGroupProps'],
  description: 'One figure with its label, note and trend. Rows of cards wrap on narrow screens. One dark card per row may lead.',
  mui: 'Custom (card)', figma: { page: 'Metrics', node: '185:279' },
  defaults: { label: 'Gross pay', value: '$248,310.50', note: 'before taxes and deductions', appearance: 'default' },
  render: p => { const { tr, ...r } = p as { tr?: boolean }; return <div style={{ width: '18rem' }}><UI.MetricCard {...P(r)} trend={tr ? { value: '12%', direction: 'up', label: 'vs last period' } : undefined} /></div>; },
  toProps: ({ tr, ...r }) => ({ ...r, trend: tr ? '{{ value: "12%", direction: "up", label: "vs last period" }}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearance × content', rows: { prop: 'appearance', label: 'Appearance', options: [{ value: 'default', label: 'Default' }, { value: 'dark', label: 'Dark', description: 'The headline figure; once per row.' }] },
    cols: { kind: 'prop', prop: 'tr', label: 'Content', options: [{ value: false, label: 'Note' }, { value: true, label: 'Trend (Figma)' }, { value: 'loading', label: 'Loading', props: { isLoading: true, tr: false } }] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Icon and footer', description: 'Figma featured icon and "View report".', props: { icon: 'bar-chart', footer: <UI.Button hierarchy="link-color" size="sm" trailingIcon="arrow-right">View report</UI.Button> }, code: '<MetricCard icon="bar-chart" footer={<Button hierarchy="link-color">View report</Button>} … />' },
    { label: 'Info tooltip', description: 'Explains how the figure is calculated.', props: { info: 'Sum of regular, overtime and bonus earnings.' } },
    { label: 'Clickable', description: 'The whole card opens detail.', props: { onClick: () => {} }, code: '<MetricCard onClick={openDetail} … />' },
    { label: 'Group', description: 'MetricCardGroup wraps below 13rem per card.', props: {}, render: () => <div style={{ width: '56rem' }}><UI.MetricCardGroup label="Payroll totals"><UI.MetricCard appearance="dark" label="Estimated gross pay" value="$248,310.50" /><UI.MetricCard label="Employees" value="312" /><UI.MetricCard label="Hours" value="12,480.5" trend={{ value: '3%', direction: 'down', label: 'vs last period' }} /></UI.MetricCardGroup></div>, code: '<MetricCardGroup label="Payroll totals">…</MetricCardGroup>' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'value', label: 'Value' }, { kind: 'text', prop: 'note', label: 'Note' }, sel('appearance', 'Appearance', [{ value: 'default', label: 'Default' }, { value: 'dark', label: 'Dark' }]), { kind: 'toggle', prop: 'tr', label: 'Trend' }, { kind: 'icon', prop: 'icon', label: 'Icon' }, { kind: 'toggle', prop: 'isLoading', label: 'Loading' }],
  usage: { anatomy: [['Icon', 'Optional featured tile'], ['Label', '1rem, with optional info'], ['Value', '1.5rem semibold, tabular'], ['Trend or note', 'Badge + comparison'], ['Footer', 'Optional link']],
    when: ['Key totals above a table or report'], whenNot: ['Many small numbers: use DetailList strip'],
    dos: ['Format values with formatCurrency / formatHours', 'Mark falling figures that are good with upIsBad'], donts: ["Don't use more than one dark card per row"], accessibility: ['Trends are named "Up 12%"; clickable cards are buttons'] },
  conflicts: [{ item: 'Charts', figma: 'Sparklines and mini charts in cards', product: 'Not in the prototypes', kept: 'Deferred to the charts batch' }],
};

const ITEMS: UI.DetailItem[] = [{ label: 'Pay group', value: 'Weekly field crew' }, { label: 'Pay rate', value: '$42.50 / hr' }, { label: 'Union', value: 'Carpenters Local 22' }, { label: 'Start date', value: 'Oct 1, 2026' }, { label: 'End date', value: '' }];
const detailList: DocModel = {
  id: 'detail-list', name: 'Detail list', level: 'molecule', component: 'DetailList', exports: ['DetailList', 'DetailItem'], api: ['DetailListProps', 'DetailItem'],
  description: 'Label and value pairs: rows in side panels and review steps, a strip of key figures, or a stacked grid in cards.',
  mui: 'Custom (<dl>)', defaults: { variant: 'table' },
  render: p => W(<UI.DetailList items={p.variant === 'strip' ? [{ label: 'Employees', value: '312' }, { label: 'Hours', value: '12,480.5' }, { label: 'Gross pay', value: '$248,310.50' }] : ITEMS} {...P(p)} />, p.variant === 'stacked' ? 30 : 36),
  toProps: r => ({ ...r, items: '{items}' }),
  matrices: [{ id: 'variants', title: 'Variants', rows: { prop: 'variant', label: 'Variant', options: [
    { value: 'table', label: 'Table', description: 'Side panels, review steps. Empty values show "—".' }, { value: 'strip', label: 'Strip', description: 'Key figures on one grey row.' },
    { value: 'stacked', label: 'Stacked', description: 'Label above value, in columns.' }] }, cols: { kind: 'state', states: ['default'] } }],
  playground: [sel('variant', 'Variant', [{ value: 'table', label: 'Table' }, { value: 'strip', label: 'Strip' }, { value: 'stacked', label: 'Stacked' }]), { kind: 'number', prop: 'columns', label: 'Columns (stacked)', min: 1, max: 4 }],
  usage: { anatomy: [['Label', 'Grey'], ['Value', 'Medium weight'], ['Divider', 'Table rows']], when: ['Read-only facts about one record'], whenNot: ['Editable values: use fields'],
    dos: ['Use the same label order everywhere a record appears'], donts: ["Don't leave a value blank; show \"—\""], accessibility: ['A real <dl> with <dt>/<dd> pairs'] },
};

const avatarItem: DocModel = {
  id: 'avatar-item', name: 'Avatar item', level: 'molecule', component: 'AvatarItem', exports: ['AvatarItem'], api: ['AvatarItemProps'],
  description: 'A person in a table cell, list or header: avatar, name and a second line. The name can open the person’s panel.',
  mui: 'Custom (Avatar)', figma: { page: 'Avatars', note: 'Avatar label group' },
  defaults: { primaryText: 'Olivia Rhye', secondaryText: 'Carpenter · EMP-1042', size: 'md' },
  render: p => { const { link, ...r } = p as { link?: boolean }; return <UI.AvatarItem {...P(r)} onClick={link ? () => {} : undefined} />; },
  toProps: ({ link, ...r }) => ({ ...r, onClick: link ? '{openPanel}' : undefined }),
  matrices: [{ id: 'states', title: 'Kind × state', transpose: true, rows: { prop: 'link', label: 'Name', options: [{ value: false, label: 'Text', description: 'Read-only.' }, { value: true, label: 'Link', description: 'Opens the side panel.', code: 'onClick' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm', description: '1.5rem avatar: dense tables.' }, { value: 'md', label: 'md', description: '2rem avatar.' }], measure: [{ label: 'Avatar', prop: 'width', target: '.MuiAvatar-root' }] },
  configurations: { title: 'Configurations', items: [{ label: 'With flag', description: 'A status icon after the name.', props: { after: <UI.InlineMessage appearance="warning">Missing W-4</UI.InlineMessage> }, code: '<AvatarItem after={<InlineMessage appearance="warning">Missing W-4</InlineMessage>} … />' }, { label: 'No avatar', description: 'Very dense tables.', props: { avatar: false } }] },
  playground: [{ kind: 'text', prop: 'primaryText', label: 'Name' }, { kind: 'text', prop: 'secondaryText', label: 'Second line' }, sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), { kind: 'toggle', prop: 'link', label: 'Link' }, { kind: 'toggle', prop: 'avatar', label: 'Avatar' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: { anatomy: [['Avatar', 'Initials or photo'], ['Name', 'Medium; blue when it is a link'], ['Second line', 'Trade, ID, email'], ['After', 'Status flag']], when: ['People in tables and lists'],
    dos: ['Put flags after the name they describe'], donts: ["Don't wrap names onto two lines; they truncate"], accessibility: ['Linked names are buttons'] },
};

function PagerDemo() { const [i, setI] = useState(3); return <UI.RecordPager index={i} total={12} noun="employee" onPrevious={() => setI(i - 1)} onNext={() => setI(i + 1)} />; }
const recordPager: DocModel = {
  id: 'record-pager', name: 'Record pager', level: 'molecule', component: 'RecordPager', exports: ['RecordPager'], api: ['RecordPagerProps'],
  description: 'Previous and next arrows with "3 of 12", for stepping through records inside a side panel without closing it.',
  mui: 'IconButton × 2', defaults: {}, render: () => <PagerDemo />, toProps: () => ({ index: '{index}', total: '{12}', noun: 'employee', onPrevious: '{prev}', onNext: '{next}' }),
  matrices: [{ id: 'states', title: 'Positions', rows: { prop: 'pos', label: 'Position', options: [{ value: 'mid', label: 'Middle', description: 'Both arrows enabled.' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Edges', items: [{ label: 'First record', description: 'Previous is disabled.', props: {}, render: () => <UI.RecordPager index={1} total={12} onPrevious={() => {}} onNext={() => {}} />, code: '<RecordPager index={1} total={12} … />' }, { label: 'Last record', description: 'Next is disabled.', props: {}, render: () => <UI.RecordPager index={12} total={12} onPrevious={() => {}} onNext={() => {}} />, code: '<RecordPager index={12} total={12} … />' }] },
  playground: [],
  usage: { anatomy: [['Arrows', 'Up and down chevrons'], ['Counter', '"3 of 12"']], when: ['Side panels opened from a table row'], dos: ['Keep the panel’s tab when moving to the next record'], donts: ["Don't use it for page navigation; use Pagination"], accessibility: ['Buttons are named "Previous employee" / "Next employee"; the group announces "Employee 3 of 12"'] },
};

const changeSummary: DocModel = {
  id: 'change-summary', name: 'Change summary', level: 'molecule', component: 'ChangeSummary', exports: ['ChangeSummary'], api: ['ChangeSummaryProps'],
  description: 'The old value struck through with its end date, then the new value in blue with its dates. Shown before saving an assignment change.',
  mui: 'Custom', defaults: { variant: 'box', title: 'Change' },
  render: p => { const { first, ...r } = p as { first?: boolean }; return W(<UI.ChangeSummary {...P(r)} from={first ? undefined : { label: 'Standard vacation 4%', note: 'Ends Oct 31, 2026' }} to={{ label: 'Union vacation 6%', note: 'Nov 1 – Dec 31, 2026' }} />, 28); },
  toProps: ({ first, ...r }) => ({ ...r, from: first ? undefined : '{{ label: "Standard vacation 4%", note: "Ends Oct 31, 2026" }}', to: '{{ label: "Union vacation 6%", note: "Nov 1 – Dec 31, 2026" }}' }),
  matrices: [{ id: 'variants', title: 'Variant × change', rows: { prop: 'variant', label: 'Variant', options: [{ value: 'box', label: 'Box', description: 'In a modal before saving.' }, { value: 'inline', label: 'Inline', description: 'In a table cell.' }] },
    cols: { kind: 'prop', prop: 'first', label: 'Change', options: [{ value: false, label: 'Replace' }, { value: true, label: 'First assignment' }] } }],
  playground: [sel('variant', 'Variant', [{ value: 'box', label: 'Box' }, { value: 'inline', label: 'Inline' }]), { kind: 'toggle', prop: 'first', label: 'First assignment' }],
  usage: { anatomy: [['Old', 'Struck through, grey'], ['End date', 'Red'], ['New', 'Blue, semibold'], ['Dates', 'Grey']], when: ['Confirming a change to an assignment, policy or rate'], dos: ['Show both end and start dates'], donts: ["Don't rely on colour alone; screen readers hear \"Current\" and \"New\""], accessibility: ['Hidden "Current:" and "New:" labels'] },
};

function StatusDemo(p: Props) { const [v, setV] = useState('enabled'); return <UI.StatusMenuButton label="Employee status" value={v} onChange={setV} {...P(p)} options={[{ value: 'enabled', label: 'Enabled', tone: 'success' }, { value: 'disabled', label: 'Disabled', tone: 'neutral' }, { value: 'terminated', label: 'Terminated', tone: 'danger' }]} />; }
const statusMenu: DocModel = {
  id: 'status-menu-button', name: 'Status menu button', level: 'molecule', component: 'StatusMenuButton', exports: ['StatusMenuButton', 'StatusOption'], api: ['StatusMenuButtonProps', 'StatusOption'],
  description: 'A status pill (dot, label, chevron) that changes the status from a menu: "Enabled ▾" in a panel header.',
  mui: 'Custom button + DropdownMenu', defaults: {}, render: p => <StatusDemo {...p} />, toProps: ({ k: _k, ...r }) => ({ ...r, label: 'Employee status', value: '{status}', options: '{options}', onChange: '{setStatus}' }),
  matrices: [{ id: 'states', title: 'States', rows: { prop: 'k', label: 'Status', options: [{ value: 'enabled', label: 'Enabled' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  playground: [{ kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }],
  usage: { anatomy: [['Dot', 'Status colour'], ['Label', 'Current status'], ['Chevron', 'Opens the menu']], when: ['A record’s status people can change in place'], whenNot: ['Read-only status: use StatusBadge'], dos: ['Confirm destructive changes (Terminate) in a modal'], donts: ["Don't use it in table rows; open the panel instead"], accessibility: ['Named "Employee status: Enabled. Change"; the menu follows DropdownMenu rules'] },
};

export const FEEDBACK_MODELS: DocModel[] = [sectionMessage, banner, inlineMessage, toast, emptyState, metricCard, detailList, avatarItem, recordPager, changeSummary, statusMenu];
