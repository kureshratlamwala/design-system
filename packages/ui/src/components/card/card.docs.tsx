/** card: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/data';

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
export default card;
