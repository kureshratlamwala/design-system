/** avatar-item: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W } from '../../../../../apps/docs/src/demo/feedback';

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
export default avatarItem;
