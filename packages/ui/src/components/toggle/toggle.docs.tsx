/** toggle: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const toggle: DocModel = {
  id: 'toggle', name: 'Toggle', level: 'atom', component: 'Toggle', exports: ['Toggle'], api: ['ToggleProps'],
  description: 'A toggle switches a setting on or off immediately. sm 36×20 (default) or md 44×24.',
  mui: 'Switch', figma: { page: 'Toggles', node: '1102:4631' },
  defaults: { 'aria-label': 'Setting', size: 'sm' },
  render: p => { const { on, ...rest } = p as { on?: string }; return <UI.Toggle {...P(rest)} checked={on === 'on'} onChange={() => {}} />; },
  toProps: ({ on, ...r }) => ({ ...r, checked: on === 'on' || undefined }),
  matrices: [{ id: 'states', title: 'Value × state', rows: { prop: 'on', label: 'Value', options: [{ value: 'off', label: 'Off', code: 'checked={false}' }, { value: 'on', label: 'On', code: 'checked' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 36×20', description: 'Default.' }, { value: 'md', label: 'md · 44×24', description: 'Standalone settings rows.' }], measure: [{ label: 'Track', prop: 'width', target: '.MuiSwitch-root' }, { label: 'Height', prop: 'height', target: '.MuiSwitch-root' }, { label: 'Thumb', prop: 'width', target: '.MuiSwitch-thumb' }], fixed: { on: 'on' } },
  configurations: { title: 'With text', items: [
    { label: 'Switch only', description: 'Pass aria-label.', props: { on: 'on' } },
    { label: 'Label right', description: 'Default.', props: { on: 'on', label: 'Pay holiday premium' } },
    { label: 'Label left, description', description: 'Settings rows: switch pushed to the right.', props: { on: 'on', label: 'Pay holiday premium', description: 'Workers who work on a holiday earn 1.5x.', labelPosition: 'left' } },
  ] },
  playground: [sel('on', 'Value', [{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]), sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }, { kind: 'text', prop: 'label', label: 'Label' }],
  usage: { anatomy: [['Track', 'Blue when on'], ['Thumb', 'White, slides sideways only']], when: ['Settings that apply immediately'], whenNot: ['Choices submitted with a form: Checkbox'], dos: ['The label says what is on'], donts: ['A toggle that needs Save'], accessibility: ['role="switch" with checked state'] },
  conflicts: [{ item: 'Default size', figma: 'sm 36×20 and md 44×24', product: 'Both used (36×20 most common)', kept: 'Figma sizes, sm default' }],
};
export default toggle;
