/** number-field: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, ONE, W } from '../../../../../apps/docs/src/demo/gaps';

const numberField: DocModel = {
  id: 'number-field', name: 'Number field', level: 'molecule', component: 'NumberField', exports: ['NumberField'], api: ['NumberFieldProps'],
  description: 'Typed numbers with min, max and step: rates, hours, amounts, tiers. Arrow keys step (Shift: ×10); − and + buttons; formats as currency, hours or percent on blur.',
  mui: 'Base UI NumberField (MUI v9 recipe) in the Lumber field', defaults: { label: 'Hourly rate', format: 'currency', defaultValue: 42.5, min: 0, step: 0.25 },
  render: p => W('18rem', <UI.NumberField {...P(p)} />),
  matrices: [{ id: 'format', title: 'Format', rows: { prop: 'format', label: 'Format', options: [
    { value: 'currency', label: 'Currency', description: '$42.50', props: { label: 'Hourly rate', defaultValue: 42.5, step: 0.25 } },
    { value: 'hours', label: 'Hours', description: '8.5 hr', props: { label: 'Daily overtime after', defaultValue: 8, step: 0.5, max: 24 } },
    { value: 'percent', label: 'Percent', description: '4%', props: { label: 'Accrual rate', defaultValue: 4, step: 0.5, max: 100 } },
    { value: 'number', label: 'Number', description: 'Plain count.', props: { label: 'Max carryover days', defaultValue: 5, step: 1 } }] }, cols: ONE }],
  configurations: { title: 'Configurations', items: [
    { label: 'Error', description: 'Out of range: the message says the limits.', props: { format: 'hours', label: 'Weekly hours', defaultValue: 90, max: 80, error: 'Enter 0 to 80 hours' } },
    { label: 'No steppers', description: 'Keys still step; for wide ranges where buttons add little.', props: { hideSteppers: true } },
    { label: 'Disabled', description: 'Set by a policy elsewhere.', props: { disabled: true } }] },
  playground: [sel('format', 'Format', [{ value: 'currency', label: 'Currency' }, { value: 'hours', label: 'Hours' }, { value: 'percent', label: 'Percent' }, { value: 'number', label: 'Number' }]), { kind: 'number', prop: 'step', label: 'Step', min: 0 }, { kind: 'toggle', prop: 'hideSteppers', label: 'Hide steppers' }, { kind: 'toggle', prop: 'disabled', label: 'Disabled' }],
  usage: { anatomy: [['Field', 'Same box as TextField; right-aligned tabular figures'], ['Steppers', '− and +, quiet'], ['Formatting', 'Intl, en-US']], when: ['Any number people type: rates, hours, limits'], whenNot: ['Picking on a scale: use Slider'], dos: ['Set min, max and step to the business rule'], donts: ["Don't use TextField for numbers"],
    accessibility: ['A spinbutton with its value text; − and + are labelled buttons'] },
};
export default numberField;
