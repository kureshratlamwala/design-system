/** side-panel: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, PanelKind, KIND_SIZE, SIZE_KIND, PanelStage, PANEL_KINDS } from '../../../../../apps/docs/src/demo/data';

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
export default sidePanel;
