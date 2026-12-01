/** tooltip: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/atoms';

const tooltip: DocModel = {
  id: 'tooltip', name: 'Tooltip', level: 'atom', component: 'Tooltip', exports: ['Tooltip'], api: ['TooltipProps'],
  description: 'A tooltip names an icon, explains a term or shows truncated text. Dark, arrowed, never interactive.',
  mui: 'Tooltip', figma: { page: 'Tooltips', node: '1052:485' },
  defaults: { content: 'Tooltip text', placement: 'top', arrow: true, open: true },
  render: p => <span style={{ display: 'inline-block', padding: '3.5rem 4.5rem' }}><UI.Tooltip {...P(p)}><span tabIndex={0} style={{ display: 'inline-flex', color: 'var(--lds-color-icon-subtle)' }}><UI.Icon name="help-circle" size={16} label="Help" /></span></UI.Tooltip></span>,
  matrices: [{ id: 'placement', title: 'Placement × content', rows: { prop: 'placement', label: 'Placement', options: ['top', 'bottom', 'left', 'right'].map(v => ({ value: v, label: v[0].toUpperCase() + v.slice(1) })) },
    cols: { kind: 'prop', prop: 'title', label: 'Content', options: [{ value: '', label: 'Text' }, { value: 'This is a tooltip', label: 'With supporting text', props: { content: 'Tooltips explain a term or name an icon.' } }] } }],
  configurations: { title: 'Arrow', items: [{ label: 'No arrow', description: 'Figma "Arrow = None".', props: { arrow: false } }] },
  playground: [sel('placement', 'Placement', ['top', 'bottom', 'left', 'right', 'top-start', 'top-end', 'bottom-start', 'bottom-end'].map(v => ({ value: v, label: v }))), { kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'content', label: 'Text' }, { kind: 'toggle', prop: 'arrow', label: 'Arrow' }],
  usage: { anatomy: [['Bubble', 'Inverse background, 0.5rem radius, 0.5rem 0.75rem padding, max 21.25rem'], ['Title', 'Optional, semibold'], ['Arrow', 'Optional']], when: ['Name an icon button', 'Explain a term', 'Show truncated text'], dos: ['Every truncation shows a tooltip'], donts: ['Links or buttons inside'], accessibility: ['Shows on hover and focus; Escape hides it'] },
};
export default tooltip;
