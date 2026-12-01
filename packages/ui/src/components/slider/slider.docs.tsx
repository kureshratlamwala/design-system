/** slider: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, ONE, W } from '../../../../../apps/docs/src/demo/gaps';

const slider: DocModel = {
  id: 'slider', name: 'Slider', level: 'molecule', component: 'Slider', exports: ['Slider'], api: ['SliderProps'],
  description: 'Pick a value or a range on a scale: accrual rates, thresholds, tier ranges. Pair with NumberField when exact entry matters.',
  mui: 'Slider', defaults: { label: 'Overtime after', range: false },
  render: p => { const { range, ...r } = p as { range?: boolean }; return W('24rem', range
    ? <UI.Slider {...P(r)} label="Tier range" defaultValue={[40, 60]} min={0} max={80} format={v => `${v} hr`} marks={[{ value: 0, label: '0' }, { value: 40, label: '40' }, { value: 80, label: '80' }]} />
    : <UI.Slider {...P(r)} defaultValue={40} min={0} max={60} step={0.5} format={v => `${v} hr`} />); },
  toProps: ({ range, ...r }) => ({ ...r, defaultValue: range ? '{[40, 60]}' : '{40}', format: '{v => `${v} hr`}' }),
  matrices: [{ id: 'kind', title: 'Kind', rows: { prop: 'range', label: 'Kind', options: [{ value: false, label: 'Single', description: 'One value.' }, { value: true, label: 'Range', description: 'From and to, with marks.' }] }, cols: ONE }],
  playground: [{ kind: 'toggle', prop: 'range', label: 'Range' }, { kind: 'toggle', prop: 'disabled', label: 'Disabled' }],
  usage: { anatomy: [['Label and value', 'Value right-aligned'], ['Track', 'Brand fill on a grey rail'], ['Thumb', '1.25rem, value bubble on drag']], when: ['Approximate values on a known scale'], whenNot: ['Exact entry: use NumberField'], dos: ['Show units in format'], donts: ["Don't use for money"], accessibility: ['Each thumb is a slider with value text; arrow keys step'] },
};
export default slider;
