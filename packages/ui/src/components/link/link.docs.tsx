/** link: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const link: DocModel = {
  id: 'link', name: 'Link', level: 'atom', component: 'Link', exports: ['Link'], api: ['LinkProps'],
  description: 'A link navigates to another page or resource. Default and subtle, with an external variant.',
  mui: 'Link', defaults: { children: 'Link text', href: '#c-link', appearance: 'default' }, childrenProp: 'children',
  render: p => <UI.Link {...P(p)} />,
  matrices: [{ id: 'states', title: 'Appearance × state', rows: { prop: 'appearance', label: 'Appearance', options: [{ value: 'default', label: 'Default', description: 'Links in text and messages.' }, { value: 'subtle', label: 'Subtle', description: 'Names and values in dense tables.' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Variants', items: [{ label: 'External', description: 'Opens a new tab with an icon and a screen-reader hint.', props: { newWindow: true } }] },
  playground: [sel('appearance', 'Appearance', [{ value: 'default', label: 'Default' }, { value: 'subtle', label: 'Subtle' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }, { kind: 'text', prop: 'children', label: 'Text' }, { kind: 'toggle', prop: 'newWindow', label: 'Opens in new tab' }],
  usage: { anatomy: [['Text', '0.875rem medium, link colour, underline on hover']], when: ['Navigation'], whenNot: ['On-page actions: Button hierarchy link-color'], dos: ['Descriptive text'], donts: ['"Click here"'], accessibility: ['New-tab links announce it'] },
};
export default link;
