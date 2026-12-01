/** checkbox: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const checkbox: DocModel = {
  id: 'checkbox', name: 'Checkbox', level: 'atom', component: 'Checkbox', exports: ['Checkbox'], api: ['CheckboxProps'],
  description: 'A checkbox selects independent options or table rows. Checked, unchecked and indeterminate, in sm 1rem and md 1.25rem.',
  mui: 'Checkbox + FormControlLabel', figma: { page: 'Checkboxes', node: '1097:63638' },
  defaults: { 'aria-label': 'Option', size: 'sm' },
  render: p => { const { checked, ...rest } = p as { checked?: string }; return <UI.Checkbox {...P(rest)} checked={checked === 'checked'} indeterminate={checked === 'indeterminate'} onChange={() => {}} />; },
  toProps: ({ checked, ...r }) => ({ ...r, checked: checked === 'checked' || undefined, indeterminate: checked === 'indeterminate' || undefined, onChange: undefined }),
  matrices: [{ id: 'states', title: 'Value × state', rows: { prop: 'checked', label: 'Value', options: [{ value: 'unchecked', label: 'Unchecked', code: 'checked={false}' }, { value: 'checked', label: 'Checked', code: 'checked' }, { value: 'indeterminate', label: 'Indeterminate', description: '"Select all" when only some rows are selected.', code: 'indeterminate' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 1rem', description: 'Default: tables, dense forms.' }, { value: 'md', label: 'md · 1.25rem', description: 'Standalone settings.' }], measure: [{ label: 'Box', prop: 'width', target: '.lds-cbx' }, { label: 'Radius', prop: 'border-radius', target: '.lds-cbx' }], fixed: { checked: 'checked' } },
  configurations: { title: 'With text', items: [
    { label: 'Box only', description: 'In tables; pass aria-label.', props: {} },
    { label: 'Label', description: 'Clicking the label toggles it.', props: { label: 'Include contractors' } },
    { label: 'Label and description', description: 'When the label needs explaining.', props: { label: 'Apply to future hires', description: 'New employees get this automatically.' } },
  ] },
  playground: [sel('checked', 'Value', [{ value: 'unchecked', label: 'Unchecked' }, { value: 'checked', label: 'Checked' }, { value: 'indeterminate', label: 'Indeterminate' }]), sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]),
    { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }, { kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'description', label: 'Description' }],
  usage: { anatomy: [['Box', '1rem (md 1.25rem), 0.25rem radius (md 0.375rem)'], ['Label', '0.875rem medium'], ['Description', 'Optional, subtlest']], when: ['Several independent choices', 'Row selection'], whenNot: ['One choice: Radio group', 'An instant setting: Toggle'], dos: ['Indeterminate on select-all when some rows are selected'], donts: ['A checkbox that saves immediately'], accessibility: ['Unlabelled boxes need aria-label', 'Mixed state uses the native indeterminate property'] },
};
export default checkbox;
