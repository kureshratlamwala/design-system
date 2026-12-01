/** checkbox-tile: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/data';

const tile: DocModel = {
  id: 'checkbox-tile', name: 'Checkbox tile', level: 'organism', component: 'CheckboxTile', exports: ['CheckboxTile'], api: ['CheckboxTileProps'],
  description: 'A large selectable option with a title, description and optional icon: setup choices, plan options. Checkbox or radio.',
  mui: 'Checkbox / Radio in a label', defaults: { title: 'Certified payroll', description: 'Adds WH-347 reports for prevailing-wage jobs.', control: 'checkbox', checked: false },
  render: p => <div style={{ width: '24rem' }}><UI.CheckboxTile key={String(p.checked)} {...P(p)} defaultChecked={!!p.checked} checked={undefined} /></div>,
  toProps: ({ checked, ...r }) => ({ ...r, checked: checked ? true : undefined, onChange: '{setChecked}' }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'checked', label: 'Value', options: [{ value: false, label: 'Unchecked' }, { value: true, label: 'Checked', description: 'Blue border and tint.' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  configurations: { title: 'Configurations', description: 'The control sits at the start (left) by default; with an icon it moves to the end so the icon leads. controlPosition overrides either way.', items: [
    { label: 'Icon', description: 'Featured icon tile; control at the end.', props: { icon: 'file-06' } },
    { label: 'Icon, control at start', description: 'controlPosition="start" with an icon.', props: { icon: 'file-06', controlPosition: 'start' } },
    { label: 'Control at end', description: 'controlPosition="end" without an icon.', props: { controlPosition: 'end' } },
    { label: 'Radio', description: 'One of a set (same name).', props: { control: 'radio', name: 'plan' } }] },
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'description', label: 'Description' }, sel('control', 'Control', [{ value: 'checkbox', label: 'Checkbox' }, { value: 'radio', label: 'Radio' }]), { kind: 'icon', prop: 'icon', label: 'Icon' }, sel('controlPosition', 'Control position', [{ value: 'start', label: 'Start (left)' }, { value: 'end', label: 'End (right)' }]), { kind: 'toggle', prop: 'checked', label: 'Checked' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }],
  usage: { anatomy: [['Control', 'Checkbox or radio: start by default, end when there is an icon (controlPosition overrides)'], ['Icon', 'Optional'], ['Title and description', 'Title semibold, description grey']], when: ['Choices that need a sentence of explanation'], whenNot: ['Short options: use Checkbox or RadioGroup'],
    dos: ['Make the whole tile clickable'], donts: ["Don't put links inside tiles"], accessibility: ['A real label wraps the input, so the whole tile toggles it'] },
};
export default tile;
