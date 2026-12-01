/** empty-state: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W } from '../../../../../apps/docs/src/demo/feedback';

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
export default emptyState;
