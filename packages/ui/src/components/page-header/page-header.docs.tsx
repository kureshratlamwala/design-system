/** page-header: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, Full } from '../../../../../apps/docs/src/demo/shell';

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
export default pageHeader;
