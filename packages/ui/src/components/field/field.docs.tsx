/** field: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, W, FIELD_CONFLICTS } from '../../../../../apps/docs/src/demo/fields';

const field: DocModel = {
  id: 'field', name: 'Field', level: 'molecule', component: 'Field', exports: ['Field'], api: ['FieldProps'],
  description: 'The frame every form control sits in: label, the control, and one message underneath. Text fields, selects, pickers and uploads all use it, so labels and messages look the same everywhere.',
  mui: 'FormControl + FormLabel + FormHelperText', figma: { page: 'Inputs', node: '85:1269', note: 'Label and hint text' },
  defaults: { label: 'Label', helperText: 'This is a hint text to help the user.' },
  render: p => W(<UI.Field {...P(p)}><UI.TextField aria-label="Sample" placeholder="Placeholder" /></UI.Field>, 20),
  matrices: [{ id: 'messages', title: 'Message types', description: 'One message at a time, in priority order: error, warning, info, helper.', rows: { prop: 'msg', label: 'Message', options: [
    { value: 'helper', label: 'Helper', description: 'Neutral guidance. Grey, no icon.', props: { helperText: 'This is a hint text to help the user.' }, code: 'helperText="…"' },
    { value: 'error', label: 'Error', description: 'Blocks saving. Says what is wrong and how to fix it.', props: { error: 'Enter a valid email address.' }, code: 'error="…"' },
    { value: 'warning', label: 'Warning', description: 'Allowed, but worth a second look.', props: { warning: 'This overrides the pay group rate.' }, code: 'warning="…"' },
    { value: 'info', label: 'Info', description: 'Context that changes nothing now.', props: { info: 'Changes apply from the next pay period.' }, code: 'info="…"' },
  ] }, cols: { kind: 'prop', prop: 'req', label: 'Label', options: [{ value: 'plain', label: 'Label' }, { value: 'required', label: 'Required + hint', props: { required: true, hint: 'Shown on the pay stub.' } }] } }],
  toProps: ({ msg: _m, req: _r, ...r }) => r,
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'helperText', label: 'Helper text' }, { kind: 'text', prop: 'error', label: 'Error' },
    { kind: 'text', prop: 'warning', label: 'Warning' }, { kind: 'text', prop: 'hint', label: 'Label tooltip' }, { kind: 'toggle', prop: 'required', label: 'Required' }],
  usage: {
    anatomy: [['Label', '0.875rem medium, 0.375rem above the control'], ['Required mark', 'Red asterisk'], ['Hint icon', 'Optional tooltip beside the label'], ['Control', 'Any field'], ['Message', '0.8125rem, one at a time'], ['Count', 'Optional, right-aligned']],
    when: ['Every form control. Lumber components already render a Field: pass label, helperText and error to them directly', 'Wrap a custom control that has no label of its own'],
    dos: ['Write labels as nouns in sentence case: "Pay group", not "Select pay group:"', 'Put format rules in helper text before people get it wrong', 'Write errors as instructions: "Enter a date after Oct 1"'],
    donts: ["Don't show more than one message", "Don't use placeholder text as the label", "Don't put red text in helper text; use error"],
    accessibility: ['The label is a real <label> tied to the control', 'Messages are linked with aria-describedby; errors also set aria-invalid', 'The hint icon is focusable and has the tooltip text as its name'],
  },
  conflicts: [FIELD_CONFLICTS[3]],
};
export default field;
