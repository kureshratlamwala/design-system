/** gauge: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, ONE } from '../../../../../apps/docs/src/demo/charts';

const gauge: DocModel = {
  id: 'gauge', name: 'Gauge', level: 'molecule', component: 'Gauge', exports: ['Gauge'], api: ['GaugeProps'],
  description: 'Progress toward a limit: budget used, hours toward overtime. Turns amber at 80% and red at 100% (thresholds configurable).',
  mui: 'MUI X Gauge', defaults: { value: 62, max: 100, label: 'Budget used' },
  render: p => <UI.Gauge {...P(p)} />,
  matrices: [{ id: 'level', title: 'Thresholds', rows: { prop: 'value', label: 'Value', options: [{ value: 62, label: 'Under', description: 'Blue.' }, { value: 86, label: 'Warning', description: 'At 80%: amber.' }, { value: 100, label: 'Limit', description: 'At 100%: red.' }] }, cols: ONE }],
  playground: [{ kind: 'number', prop: 'value', label: 'Value', min: 0, max: 120 }, { kind: 'text', prop: 'label', label: 'Label' }],
  usage: { anatomy: [['Arc', 'Reference arc grey, value arc in the level colour'], ['Figure', 'Percentage or text'], ['Label', 'Below']], when: ['One value against a limit'], whenNot: ['Several values: use BarChart or ProgressBar'], dos: ['Set thresholds that match the business rule'], donts: ["Don't use for completion of a task: use ProgressBar"], accessibility: ['A figure named with the label and percentage'] },
};
export default gauge;
