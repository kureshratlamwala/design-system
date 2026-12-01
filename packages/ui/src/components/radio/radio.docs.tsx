/** radio: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const radio: DocModel = {
  id: 'radio', name: 'Radio group', level: 'atom', component: 'RadioGroup', exports: ['RadioGroup'], api: ['RadioGroupProps', 'RadioOption'],
  description: 'A radio group picks exactly one option. sm 1rem or md 1.25rem radios; the card variant gives each option a description.',
  mui: 'RadioGroup + Radio', figma: { page: 'Checkboxes', note: 'Type = Radio' },
  defaults: { size: 'sm', options: [{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }], value: 'a' },
  render: p => { const { selected, ...rest } = p as { selected?: string }; return <UI.RadioGroup {...P(rest)} value={selected === 'unselected' ? 'b' : 'a'} options={[{ value: 'a', label: 'Option' }]} onChange={() => {}} />; },
  toProps: ({ selected, ...r }) => ({ ...r, value: selected === 'unselected' ? '' : 'a', options: [{ value: 'a', label: 'Option' }] }),
  matrices: [{ id: 'states', title: 'Value × state', rows: { prop: 'selected', label: 'Value', options: [{ value: 'unselected', label: 'Unselected', code: 'value=""' }, { value: 'selected', label: 'Selected', code: 'value="a"' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 1rem' }, { value: 'md', label: 'md · 1.25rem' }], measure: [{ label: 'Circle', prop: 'width', target: '.lds-rdo' }], fixed: { selected: 'selected' } },
  configurations: { title: 'Layouts', items: [
    { label: 'Vertical', description: 'Default.', props: { options: [{ value: 'a', label: 'Per hour worked' }, { value: 'b', label: 'Percentage of gross' }], value: 'a', label: 'Calculation method' } },
    { label: 'Horizontal', description: 'Two or three short options.', props: { orientation: 'horizontal', options: [{ value: 'a', label: 'Immediately' }, { value: 'b', label: 'Next pay period' }], value: 'b', label: 'Timing' } },
    { label: 'Cards', description: 'Options that need a description.', props: { variant: 'card', options: [{ value: 'a', label: 'New payroll', description: 'Creates a draft.' }, { value: 'b', label: 'Existing draft', description: 'Adds to it.' }], value: 'a' } },
  ] },
  playground: [sel('selected', 'Value', [{ value: 'selected', label: 'Selected' }, { value: 'unselected', label: 'Unselected' }]), sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }],
  usage: { anatomy: [['Radio', '1rem (md 1.25rem), 0.375rem dot (md 0.5rem)'], ['Legend', 'The question'], ['Card', 'Blue border and tint when selected']], when: ['One choice from two to six'], dos: ['Preselect a safe default'], donts: ['A single radio'], accessibility: ['fieldset and legend', 'Arrow keys move the selection'] },
};
export default radio;
