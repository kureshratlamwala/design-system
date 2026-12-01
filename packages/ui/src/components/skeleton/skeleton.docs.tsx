/** skeleton: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const skeleton: DocModel = {
  id: 'skeleton', name: 'Skeleton', level: 'atom', component: 'Skeleton', exports: ['Skeleton'], api: ['SkeletonProps'],
  description: 'A skeleton holds the shape of content while it loads.', mui: 'Skeleton', defaults: { shape: 'text', width: '10rem', height: '0.875rem' },
  render: p => <UI.Skeleton {...P(p)} />,
  matrices: [{ id: 'shape', title: 'Shapes', rows: { prop: 'shape', label: 'Shape', options: [{ value: 'text', label: 'Text', description: 'Lines of text; radius 0.375rem.', props: { width: '10rem', height: '0.875rem' } }, { value: 'rect', label: 'Rectangle', description: 'Cards, charts; radius 0.5rem.', props: { width: '10rem', height: '4rem' } }, { value: 'circle', label: 'Circle', description: 'Avatars.', props: { width: '2.5rem', height: '2.5rem' } }] },
    cols: { kind: 'state', states: ['default'] } }],
  playground: [sel('shape', 'Shape', [{ value: 'text', label: 'Text' }, { value: 'rect', label: 'Rectangle' }, { value: 'circle', label: 'Circle' }]), { kind: 'number', prop: 'width', label: 'Width', min: 8, max: 600 }, { kind: 'number', prop: 'height', label: 'Height', min: 8, max: 300 }],
  usage: { anatomy: [['Block', 'Neutral wave']], when: ['Page loads, tab and filter changes'], dos: ['Mirror the final layout'], donts: ['A spinner over a blank page'], accessibility: ['Hidden from assistive tech; the container sets aria-busy'] },
};
export default skeleton;
