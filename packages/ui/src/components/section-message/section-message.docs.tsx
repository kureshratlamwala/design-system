/** section-message: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, APPEAR, W } from '../../../../../apps/docs/src/demo/feedback';

const sectionMessage: DocModel = {
  id: 'section-message', name: 'Section message', level: 'molecule', component: 'SectionMessage', exports: ['SectionMessage', 'MESSAGE_ICON', 'MessageAppearance'], api: ['SectionMessageProps'],
  description: 'A tinted message about one section of a page: what happened and what to do. Errors are announced immediately.',
  mui: 'Alert + AlertTitle', figma: { page: 'Alerts & notifications', node: '176:4256', note: 'Alerts' },
  defaults: { appearance: 'information', title: 'Changes apply from the next pay period', children: 'Overtime now starts after 40 hours a week for every union crew.' },
  childrenProp: 'children',
  render: p => { const { act, dismiss, ...r } = p as { act?: boolean; dismiss?: boolean }; return W(<UI.SectionMessage {...P(r)} onDismiss={dismiss ? () => {} : undefined} actions={act ? <><UI.Button hierarchy="link-gray" size="sm">Dismiss</UI.Button><UI.Button hierarchy="link-color" size="sm">View changes</UI.Button></> : undefined} />); },
  toProps: ({ act, dismiss, ...r }) => ({ ...r, actions: act ? '{<Button hierarchy="link-color">View changes</Button>}' : undefined, onDismiss: dismiss ? '{dismiss}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearances', rows: { prop: 'appearance', label: 'Appearance', options: APPEAR }, cols: { kind: 'prop', prop: 'act', label: 'Content', options: [{ value: false, label: 'Text' }, { value: true, label: 'With actions and close', props: { dismiss: true } }] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Text only', description: 'No title for short messages.', props: { title: undefined, children: 'Timesheets for this week are locked.' } },
    { label: 'Title only', description: 'When the title says it all.', props: { children: undefined, appearance: 'success', title: 'All timesheets approved' } },
  ] },
  playground: [sel('appearance', 'Appearance', APPEAR), { kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'children', label: 'Text' }, { kind: 'toggle', prop: 'act', label: 'Actions' }, { kind: 'toggle', prop: 'dismiss', label: 'Close button' }],
  usage: {
    anatomy: [['Featured icon', 'Glyph with two faint rings'], ['Title', '600 weight, optional'], ['Text', '500 weight'], ['Actions', 'Link buttons, optional'], ['Close', 'Optional']],
    when: ['A message about one section: a form, a table, a card'], whenNot: ['The whole page: use Banner', 'After an action: use Toast', 'One field: use the field’s error'],
    dos: ['Say what to do next', 'Use error only when something blocks progress'], donts: ["Don't stack several messages; combine them", "Don't use colour alone; the icon carries meaning too"],
    accessibility: ['Errors use role="alert"; others role="status"', 'The close button is named "Dismiss"'],
  },
  conflicts: [{ item: 'Look', figma: 'White card with coloured icon', product: 'Tinted fill and border per appearance (v1.2)', kept: 'Product' }],
};
export default sectionMessage;
