/** progress-bar: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const progress: DocModel = {
  id: 'progress-bar', name: 'Progress bar', level: 'atom', component: 'ProgressBar', exports: ['ProgressBar'], api: ['ProgressBarProps'],
  description: 'A progress bar shows how far a longer job has got: determinate, indeterminate, in four tones.',
  mui: 'LinearProgress', figma: { page: 'Progress indicators' }, defaults: { value: 60, label: 'Uploading', showValue: true, tone: 'primary' },
  render: p => <div style={{ width: '15rem' }}><UI.ProgressBar {...P(p)} /></div>,
  matrices: [{ id: 'tone', title: 'Tone × value', rows: { prop: 'tone', label: 'Tone', options: [{ value: 'primary', label: 'Primary', description: 'In progress.' }, { value: 'success', label: 'Success', description: 'Completed.' }, { value: 'warning', label: 'Warning' }, { value: 'error', label: 'Error', description: 'Failed.' }] },
    cols: { kind: 'prop', prop: 'value', label: 'Value', options: [{ value: 0, label: '0%' }, { value: 40, label: '40%' }, { value: 100, label: '100%' }] } }],
  configurations: { title: 'Variants', items: [{ label: 'Indeterminate', description: 'When progress is unknown.', props: { value: undefined, showValue: false } }, { label: 'No label', description: 'Inside compact layouts; still named for screen readers.', props: { label: undefined } }] },
  playground: [{ kind: 'number', prop: 'value', label: 'Value', min: 0, max: 100 }, sel('tone', 'Tone', [{ value: 'primary', label: 'Primary' }, { value: 'success', label: 'Success' }, { value: 'warning', label: 'Warning' }, { value: 'error', label: 'Error' }]), { kind: 'text', prop: 'label', label: 'Label' }, { kind: 'toggle', prop: 'showValue', label: 'Show value' }],
  usage: { anatomy: [['Track', '0.5rem, neutral'], ['Bar', 'Tone colour'], ['Label and value', 'Optional']], when: ['Uploads, pushes, generation'], dos: ['Indeterminate when unknown'], donts: ['A fake percentage'], accessibility: ['role="progressbar" with a name'] },
};
export default progress;
