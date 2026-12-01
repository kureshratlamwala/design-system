/** split-button: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/navigation';

const split: DocModel = {
  id: 'split-button', name: 'Split button', level: 'molecule', component: 'SplitButton', exports: ['SplitButton'], api: ['SplitButtonProps'],
  description: 'One main action with related actions behind the arrow: Approve / Approve and lock, Push / Push selected.',
  mui: 'ButtonGroup + Button + Menu', figma: { page: 'Button groups' },
  defaults: { label: 'Approve', hierarchy: 'primary', size: 'md' },
  render: p => <UI.SplitButton items={[{ id: 'lock', label: 'Approve and lock' }, { id: 'reject', label: 'Reject', destructive: true }]} {...P(p)} />,
  toProps: r => ({ ...r, items: '{items}' }),
  matrices: [{ id: 'states', title: 'Hierarchy × state', rows: { prop: 'hierarchy', label: 'Hierarchy', options: [
    { value: 'primary', label: 'Primary', description: 'The page’s main action.' }, { value: 'secondary-gray', label: 'Secondary gray', description: 'Everywhere else, and in table rows.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'pressed', 'focus', 'disabled'] } }],
  sizes: { prop: 'size', options: [{ value: 'xs', label: 'xs · 2rem', description: 'Table rows.' }, { value: 'sm', label: 'sm · 2.25rem', description: 'Toolbars.' }, { value: 'md', label: 'md · 2.5rem', description: 'Default.' }],
    measure: [{ label: 'Height', prop: 'height', target: '.MuiButton-root' }, { label: 'Arrow width', prop: 'width', target: '.MuiButtonGroup-lastButton' }] },
  configurations: { title: 'Configurations', items: [
    { label: 'Leading icon', description: 'Same icon rules as Button.', props: { leadingIcon: 'check' } },
    { label: 'Full width', description: 'Fixed-width table columns.', props: { fullWidth: true }, render: () => <div style={{ width: '15rem' }}><UI.SplitButton fullWidth label="Approve" size="xs" hierarchy="secondary-gray" items={[{ id: 'a', label: 'Approve and lock' }]} /></div>, code: '<SplitButton fullWidth size="xs" … />' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, sel('hierarchy', 'Hierarchy', [{ value: 'primary', label: 'Primary' }, { value: 'secondary-gray', label: 'Secondary gray' }]),
    sel('size', 'Size', [{ value: 'xs', label: 'xs' }, { value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'pressed', 'focus', 'disabled'] }, { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' }],
  usage: {
    anatomy: [['Main button', 'The action that runs on click'], ['Divider', '1px'], ['Arrow', 'Opens related actions']],
    when: ['A main action with close variants'], whenNot: ['Unrelated actions: use DropdownMenu'],
    dos: ['Make the main action the most common one'], donts: ["Don't put the only safe option behind the arrow"],
    accessibility: ['The arrow is a separate button named "More actions"', 'The menu follows DropdownMenu keyboard rules'],
  },
};
export default split;
