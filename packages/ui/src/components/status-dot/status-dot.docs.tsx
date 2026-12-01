/** status-dot: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const statusDot: DocModel = {
  id: 'status-dot', name: 'Status dot', level: 'atom', component: 'StatusDot', exports: ['StatusDot'], api: ['StatusDotProps'],
  description: 'A status dot marks state in dense lists with an 0.5rem dot and a label.', mui: 'Custom', defaults: { tone: 'success', children: 'Active' }, childrenProp: 'children',
  render: p => <UI.StatusDot {...P(p)} />,
  matrices: [{ id: 'tones', title: 'Tones', rows: { prop: 'tone', label: 'Tone', options: ['success', 'warning', 'danger', 'information', 'discovery', 'neutral'].map(t => ({ value: t, label: t[0].toUpperCase() + t.slice(1) })) }, cols: { kind: 'state', states: ['default'] } }],
  playground: [sel('tone', 'Tone', ['success', 'warning', 'danger', 'information', 'discovery', 'neutral'].map(t => ({ value: t, label: t }))), { kind: 'text', prop: 'children', label: 'Label' }],
  usage: { anatomy: [['Dot', '0.5rem'], ['Label', '0.875rem medium']], when: ['State in request lists and timelines'], dos: ['Always with a label'], donts: ['A dot alone'], accessibility: ['The label carries the meaning'] },
};
export default statusDot;
