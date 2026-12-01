/** text-field: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W, FIELD_SIZES, FIELD_STATES, FIELD_MEASURE, FIELD_CONFLICTS } from '../../../../../apps/docs/src/demo/fields';

const textField: DocModel = {
  id: 'text-field', name: 'Text field', level: 'molecule', component: 'TextField', exports: ['TextField', 'TextArea', 'SearchField'], api: ['TextFieldProps', 'TextAreaProps'],
  description: 'A single line of text, number or currency. TextArea for longer notes; SearchField for search boxes in toolbars.',
  mui: 'OutlinedInput', figma: { page: 'Inputs', node: '1090:57817', note: 'Input field' },
  defaults: { label: 'Email', placeholder: 'olivia@lumberfi.com', size: 'md' },
  render: p => { const { value: v, ...r } = p as { value?: string }; return W(<UI.TextField key={String(v ?? '')} defaultValue={v ?? ''} {...P(r)} />); },
  toProps: ({ value, ...r }) => ({ ...r, defaultValue: value || undefined }),
  matrices: [
    { id: 'states', title: 'State × value', transpose: true, description: 'Each cell is the real field. Hover and focus are shown without interaction.', rows: { prop: 'value', label: 'Value', options: [
      { value: '', label: 'Placeholder', description: 'Empty, showing the hint text.', code: 'placeholder="…"' }, { value: 'olivia@lumberfi.com', label: 'Filled', description: 'Has a value.', code: 'defaultValue="…"' }] },
      cols: { kind: 'state', states: [...FIELD_STATES, 'readonly'] } },
  ],
  sizes: { prop: 'size', options: FIELD_SIZES, measure: FIELD_MEASURE },
  configurations: { title: 'Types', description: 'Figma input types, built from props.', items: [
    { label: 'Default', description: 'Label, field, helper text.', props: { helperText: 'We never share it.' } },
    { label: 'Icon leading', description: 'An icon that says what the field holds.', props: { leadingIcon: 'mail-01', label: 'Email' } },
    { label: 'Leading text', description: 'Fixed text before the value.', props: { label: 'Website', prefix: 'https://', placeholder: 'lumberfi.com' } },
    { label: 'Currency', description: 'Right-aligned digits with $.', props: { label: 'Hourly rate', format: 'currency', placeholder: '0.00' } },
    { label: 'Percent', description: 'Right-aligned digits with %.', props: { label: 'Tax rate', format: 'percent', placeholder: '0' } },
    { label: 'Suffix', description: 'Unit after the value.', props: { label: 'Hours', suffix: 'hrs', format: 'number', placeholder: '0' } },
    { label: 'Clearable', description: 'Clear button while there is a value.', props: { clearable: true }, render: () => W(<UI.TextField label="Email" clearable defaultValue="olivia@lumberfi.com" />), code: '<TextField label="Email" clearable defaultValue="…" />' },
    { label: 'Character count', description: 'For fields with a hard limit.', props: {}, render: () => W(<UI.TextField label="Pay stub memo" maxLength={40} showCount defaultValue="Retro pay for October" />), code: '<TextField label="Pay stub memo" maxLength={40} showCount />' },
    { label: 'Search field', description: 'Search icon, clear, 2.25rem. Toolbars and filter bars.', props: {}, render: () => W(<UI.SearchField aria-label="Search employees" placeholder="Search employees" />), code: '<SearchField aria-label="Search employees" placeholder="Search employees" />' },
    { label: 'Text area', description: 'Notes and reasons. 3 lines, resizable.', props: {}, render: () => W(<UI.TextArea label="Reason" placeholder="Explain the adjustment" maxLength={200} showCount />), code: '<TextArea label="Reason" maxLength={200} showCount />' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'placeholder', label: 'Placeholder' }, sel('size', 'Size', FIELD_SIZES),
    { kind: 'state', label: 'State', states: [...FIELD_STATES, 'readonly'] }, { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' },
    sel('format', 'Format', [{ value: 'text', label: 'Text' }, { value: 'currency', label: 'Currency' }, { value: 'percent', label: 'Percent' }, { value: 'number', label: 'Number' }]),
    { kind: 'text', prop: 'prefix', label: 'Prefix' }, { kind: 'text', prop: 'suffix', label: 'Suffix' }, { kind: 'text', prop: 'helperText', label: 'Helper text' },
    { kind: 'toggle', prop: 'clearable', label: 'Clearable' }, { kind: 'toggle', prop: 'required', label: 'Required' }],
  usage: {
    anatomy: [['Label', 'Above the field'], ['Leading icon or prefix', 'Optional'], ['Value or placeholder', '0.875rem'], ['Suffix, clear or edit icon', 'Optional'], ['Message', 'Helper, error, warning or info']],
    when: ['Short free text: names, emails, amounts, codes', 'TextArea for anything longer than a sentence', 'SearchField to filter a list or table'],
    whenNot: ['Choosing from known values: use Select or Combobox', 'Dates and times: use DatePicker or TimePicker'],
    dos: ['Use format="currency" for money so digits align right', 'Size the width to the expected value, not the column', 'Use 2.25rem (sm) only in filter bars and table cells'],
    donts: ["Don't disable a field to show a fixed value; use readOnlyDisplay", "Don't use the placeholder as the label", "Don't add a lock icon; Lumber uses the muted edit icon"],
    accessibility: ['Fields without a visible label need aria-label', 'Currency and percent set inputMode="decimal" for mobile keyboards', 'The clear button is named "Clear"'],
  },
  conflicts: FIELD_CONFLICTS,
};
export default textField;
