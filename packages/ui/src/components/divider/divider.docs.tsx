/** divider: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const divider: DocModel = {
  id: 'divider', name: 'Divider', level: 'atom', component: 'Divider', exports: ['Divider'], api: ['DividerProps'],
  description: 'A divider separates groups of content with a 1px rule.', mui: 'Divider', figma: { page: 'Content dividers' }, defaults: { orientation: 'horizontal', appearance: 'default' },
  render: p => <div style={p.orientation === 'vertical' ? { display: 'flex', height: '2.5rem', gap: '0.75rem', alignItems: 'stretch' } : { width: '12.5rem' }}><UI.Divider {...P(p)} /></div>,
  matrices: [{ id: 'orientation', title: 'Orientation × appearance', rows: { prop: 'orientation', label: 'Orientation', options: [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }] }, cols: { kind: 'prop', prop: 'appearance', label: 'Appearance', options: [{ value: 'default', label: 'Default' }, { value: 'subtle', label: 'Subtle' }] } }],
  playground: [sel('orientation', 'Orientation', [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }]), sel('appearance', 'Appearance', [{ value: 'default', label: 'Default' }, { value: 'subtle', label: 'Subtle' }])],
  usage: { anatomy: [['Rule', '1px']], when: ['Separate groups inside a surface'], dos: ['Prefer space in settings pages'], donts: ['A rule under every row'], accessibility: ['role="separator"'] },
};
export default divider;
