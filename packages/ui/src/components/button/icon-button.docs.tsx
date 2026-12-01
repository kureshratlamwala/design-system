/** icon-button: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, HIERARCHIES, BTN_SIZES, sel } from '../../../../../apps/docs/src/demo/atoms';

const iconButton: DocModel = {
  id: 'icon-button', name: 'Icon button', level: 'atom', component: 'IconButton', exports: ['IconButton'], api: ['IconButtonProps'],
  description: 'An icon-only button for well-known actions: close, more, edit, history. Same hierarchies and sizes as Button, and always named.',
  mui: 'IconButton', figma: { page: 'Buttons', note: 'Icon = Only' },
  defaults: { icon: 'settings', label: 'Settings', hierarchy: 'tertiary-gray', size: 'md' },
  render: p => <UI.IconButton {...P(p)} />,
  matrices: [
    { id: 'states', title: 'Hierarchy × state', rows: { prop: 'hierarchy', label: 'Hierarchy', options: [...HIERARCHIES.filter(h => !String(h.value).startsWith('link')), { value: 'inverse', label: 'Inverse', description: 'On dark surfaces such as the top navigation.' }] },
      cols: { kind: 'state', states: ['default', 'hover', 'pressed', 'focus', 'disabled'] } },
  ],
  sizes: { prop: 'size', options: BTN_SIZES, measure: [{ label: 'Size', prop: 'width' }, { label: 'Icon', prop: 'width', target: 'svg' }, { label: 'Radius', prop: 'border-radius' }] },
  playground: [sel('hierarchy', 'Hierarchy', [...HIERARCHIES.filter(h => !String(h.value).startsWith('link')), { value: 'inverse', label: 'Inverse' }]), { kind: 'toggle', prop: 'destructive', label: 'Destructive' }, sel('size', 'Size', BTN_SIZES),
    { kind: 'state', label: 'State', states: ['default', 'hover', 'pressed', 'focus', 'disabled'] }, { kind: 'icon', prop: 'icon', label: 'Icon' }, { kind: 'text', prop: 'label', label: 'Accessible name' }],
  usage: { anatomy: [['Container', 'Square, equal to the button height'], ['Icon', '1rem at xs and sm, 1.25rem from md']], when: ['Close, more actions, row tools, top navigation'], dos: ['Name every icon button (label)', 'Pair with a tooltip when the icon is not universal'], donts: ['An icon button for the main action'], accessibility: ['label becomes aria-label and the native title'] },
};
export default iconButton;
