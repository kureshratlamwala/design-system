/** spinner: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const spinner: DocModel = {
  id: 'spinner', name: 'Spinner', level: 'atom', component: 'Spinner', exports: ['Spinner'], api: ['SpinnerProps'],
  description: 'A spinner shows a short wait inside a control or toast. It inherits the text colour.',
  mui: 'CircularProgress', figma: { page: 'Loading indicators' }, defaults: { size: 20, label: 'Loading' },
  render: p => <span style={{ color: 'var(--lds-color-icon-brand)', display: 'inline-flex' }}><UI.Spinner {...P(p)} /></span>,
  matrices: [], sizes: { prop: 'size', options: [{ value: 16, label: '16', description: 'In buttons.' }, { value: 20, label: '20', description: 'Default.' }, { value: 32, label: '32', description: 'Panels.' }], measure: [{ label: 'Size', prop: 'width', target: '.MuiCircularProgress-root' }] },
  playground: [sel('size', 'Size', [{ value: 16, label: '16' }, { value: 20, label: '20' }, { value: 32, label: '32' }]), { kind: 'text', prop: 'label', label: 'Accessible label' }],
  usage: { anatomy: [['Ring', 'currentColor']], when: ['Waits of a few seconds inside a control'], whenNot: ['Page loads: Skeleton'], dos: ['Pair with text for longer waits'], donts: ['Several at once'], accessibility: ['Named for screen readers'] },
};
export default spinner;
