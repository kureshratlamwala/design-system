/** chip-toggle: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, ONE, DAYS } from '../../../../../apps/docs/src/demo/gaps';

const chipToggle: DocModel = {
  id: 'chip-toggle', name: 'Chip toggle group', level: 'molecule', component: 'ChipToggleGroup', exports: ['ChipToggleGroup'], api: ['ChipToggleGroupProps'],
  description: 'Chips that stay on: work days, or one of two choices ("Vacation days" / "Cash out"). From the holiday calendar settings.',
  mui: 'ToggleButtonGroup', defaults: { label: 'Work days', multiple: true },
  render: p => { const multi = p.multiple !== false; return <UI.ChipToggleGroup {...P(p)} options={multi ? DAYS : [{ value: 'days', label: 'Vacation days' }, { value: 'cash', label: 'Cash out' }]} defaultValue={multi ? ['mon', 'tue', 'wed', 'thu', 'fri'] : ['days']} />; },
  toProps: r => ({ ...r, options: '{days}', value: '{selected}', onChange: '{setSelected}' }),
  matrices: [{ id: 'mode', title: 'Mode', rows: { prop: 'multiple', label: 'Mode', options: [{ value: true, label: 'Multiple', description: 'Any number on.' }, { value: false, label: 'Single', description: 'Exactly one on.', props: { label: 'Payout' } }] }, cols: ONE }],
  playground: [{ kind: 'toggle', prop: 'multiple', label: 'Multiple' }, { kind: 'toggle', prop: 'disabled', label: 'Disabled' }],
  usage: { anatomy: [['Chip', '2.5rem, slate border'], ['On', 'Brand border and tint']], when: ['Short options shown all at once'], whenNot: ['More than eight options: use Select'], dos: ['Keep labels to a word or two'], donts: ["Don't use for actions"], accessibility: ['A labelled group of toggle buttons with aria-pressed'] },
};
export default chipToggle;
