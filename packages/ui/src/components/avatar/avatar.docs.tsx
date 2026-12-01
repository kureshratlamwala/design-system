/** avatar: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, AV_SIZES } from '../../../../../apps/docs/src/demo/atoms';

const avatar: DocModel = {
  id: 'avatar', name: 'Avatar', level: 'atom', component: 'Avatar', exports: ['Avatar', 'AvatarGroup', 'initials'], api: ['AvatarProps', 'AvatarGroupProps'],
  description: 'An avatar represents a person: photo, initials on the brand tint, or a placeholder, with an optional status dot.',
  mui: 'Avatar, AvatarGroup', figma: { page: 'Avatars', node: '18:1350' },
  defaults: { name: 'Olivia Rhye', size: 'md' },
  render: p => { const { content: _c, ...rest } = p as { content?: string }; return <UI.Avatar {...P(rest)} />; },
  toProps: ({ content: _c, ...r }) => r,
  matrices: [{ id: 'content', title: 'Content × size', rows: { prop: 'content', label: 'Content', options: [
    { value: 'initials', label: 'Initials', description: 'Default when there is no photo.', props: {}, code: 'name="Olivia Rhye"' },
    { value: 'placeholder', label: 'Placeholder', description: 'Unknown person.', props: { name: undefined }, code: 'no name' },
    { value: 'status', label: 'With status', description: 'Online, away, busy or offline.', props: { status: 'online' }, code: 'status="online"' },
  ] }, cols: { kind: 'prop', prop: 'size', label: 'Size', options: AV_SIZES } }],
  sizes: { prop: 'size', options: AV_SIZES, measure: [{ label: 'Size', prop: 'width' }, { label: 'Text', prop: 'font-size' }] },
  configurations: { title: 'Groups', items: [{ label: 'Avatar group', description: 'Overlapping, +N overflow.', props: {}, render: () => <UI.AvatarGroup names={['Olivia Rhye', 'Phoenix Baker', 'Lana Steiner', 'Demi Wilkinson', 'Candice Wu', 'Natali Craig']} />, code: "<AvatarGroup names={['Olivia Rhye', 'Phoenix Baker', …]} max={4} />" }] },
  playground: [sel('size', 'Size', AV_SIZES), { kind: 'text', prop: 'name', label: 'Name' }, sel('status', 'Status', [{ value: '', label: 'None' }, { value: 'online', label: 'Online' }, { value: 'away', label: 'Away' }, { value: 'busy', label: 'Busy' }, { value: 'offline', label: 'Offline' }])],
  usage: { anatomy: [['Circle', 'xs 24 to 2xl 64'], ['Initials', 'Two letters, brand text on brand tint'], ['Status', 'Bottom-right dot with a white ring']], when: ['People in tables, pickers and panels'], dos: ['xs in dense tables'], donts: ['Avatars for things that are not people'], accessibility: ['The name is the accessible label'] },
  conflicts: [
    { item: 'Fill', figma: 'Grey #f2f4f7 with grey text', product: 'Brand tint #eff4ff with blue text (Push to payroll, Employee selection)', kept: 'Product' },
    { item: 'Sizes', figma: '24 / 32 / 40 / 48 / 56 / 64', product: '24, 28, 34, 36, 42 seen', kept: 'Figma scale' },
  ],
};
export default avatar;
