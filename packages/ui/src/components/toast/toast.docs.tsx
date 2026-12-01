/** toast: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, ToastDemo } from '../../../../../apps/docs/src/demo/feedback';

const toast: DocModel = {
  id: 'toast', name: 'Toast', level: 'molecule', component: 'Toast', exports: ['useToast', 'ToastProvider', 'Toast', 'ToastOptions'], api: ['ToastOptions'],
  description: 'Feedback after an action, top right. Closes by itself (errors stay longer; loading stays until replaced). Show with useToast().',
  mui: 'Custom stack (role=status / alert)', figma: { page: 'Alerts & notifications', note: 'Notifications' },
  defaults: { appearance: 'success', title: 'Pay group assigned', description: '12 employees moved to Weekly field crew.' },
  render: p => { const { act, ...r } = p as { act?: boolean }; return <div style={{ width: '25rem' }}><UI.Toast {...P(r)} actions={act ? [{ label: 'Undo', onClick: () => {} }, { label: 'View', onClick: () => {} }] : undefined} onClose={() => {}} /></div>; },
  toProps: ({ act, ...r }) => ({ ...r, actions: act ? '{[{ label: "Undo", onClick: undo }]}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearances', rows: { prop: 'appearance', label: 'Appearance', options: [
    { value: 'success', label: 'Success', description: 'Past tense: "Pay group assigned". 5s.' }, { value: 'error', label: 'Error', description: 'What failed and what to do. 8s.' },
    { value: 'warning', label: 'Warning', description: 'Done, with a caveat.' }, { value: 'information', label: 'Information', description: 'Neutral news.' },
    { value: 'loading', label: 'Loading', description: 'Stays until replaced by the same id.' }] }, cols: { kind: 'prop', prop: 'act', label: 'Content', options: [{ value: false, label: 'Text' }, { value: true, label: 'With actions' }] } }],
  configurations: { title: 'Live', items: [{ label: 'useToast()', description: 'Press to show real toasts in the top-right stack.', props: {}, render: () => <ToastDemo />,
    code: "const toast = useToast();\ntoast.show({ title: 'Pay group assigned', actions: [{ label: 'Undo', onClick: undo }] });\n// loading → success: reuse the id\ntoast.show({ id: 'push', appearance: 'loading', title: 'Pushing…' });\ntoast.show({ id: 'push', title: 'Pushed' });" }] },
  playground: [sel('appearance', 'Appearance', ['success', 'error', 'warning', 'information', 'loading'].map(v => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }))), { kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'description', label: 'Description' }, { kind: 'toggle', prop: 'act', label: 'Actions' }],
  usage: {
    anatomy: [['Icon', 'Featured icon, or spinner while loading'], ['Title', 'One line, past tense'], ['Description', 'Optional'], ['Actions', 'Undo, View'], ['Close', 'Always, except loading']],
    when: ['Confirming an action people just took'], whenNot: ['Errors people must fix on the page: use SectionMessage or the field error'],
    dos: ['Offer Undo for reversible actions', 'Replace a loading toast with its result'], donts: ["Don't show more than four at once", "Don't put long text in a toast"],
    accessibility: ['The stack is an aria-live region; errors use role="alert"', 'Toasts never take focus'],
  },
};
export default toast;
