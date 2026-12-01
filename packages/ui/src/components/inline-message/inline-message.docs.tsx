/** inline-message: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, APPEAR } from '../../../../../apps/docs/src/demo/feedback';

const inlineMessage: DocModel = {
  id: 'inline-message', name: 'Inline message', level: 'molecule', component: 'InlineMessage', exports: ['InlineMessage'], api: ['InlineMessageProps'],
  description: 'An icon, with optional short text, that opens the detail in a small popup. For table cells and next to values.',
  mui: 'Custom button + Popover', defaults: { appearance: 'warning', title: '2 warnings', children: 'Overtime is over 20 hours this week. Rate differs from the pay group.' }, childrenProp: 'children',
  render: p => <UI.InlineMessage {...P(p)} />,
  matrices: [{ id: 'states', title: 'Appearance × state', rows: { prop: 'appearance', label: 'Appearance', options: APPEAR.filter(a => ['information', 'success', 'warning', 'error'].includes(String(a.value))) }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Configurations', items: [{ label: 'Icon only', description: 'Dense table cells; the icon is named "Warning: show details".', props: { title: undefined } }] },
  playground: [sel('appearance', 'Appearance', APPEAR.filter(a => ['information', 'success', 'warning', 'error'].includes(String(a.value)))), { kind: 'text', prop: 'title', label: 'Short text' }, { kind: 'text', prop: 'children', label: 'Detail' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: { anatomy: [['Icon', 'Semantic colour'], ['Short text', 'Optional'], ['Popup', 'The detail, on click']], when: ['Flags inside table cells and next to values'], whenNot: ['Messages people must read: use SectionMessage'],
    dos: ['Keep the short text to a count or two words'], donts: ["Don't hide blocking errors in a popup"], accessibility: ['A real button with aria-expanded; the popup is a labelled dialog'] },
};
export default inlineMessage;
