/** notification-center: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, ONE, NcDemo } from '../../../../../apps/docs/src/demo/specialised';

const notificationCenter: DocModel = {
  id: 'notification-center', name: 'Notification center', level: 'organism', component: 'NotificationCenter', exports: ['NotificationCenter', 'NotificationItem', 'TaskItem', 'NotificationSection'],
  api: ['NotificationCenterProps', 'NotificationSection', 'NotificationItemProps', 'TaskItemProps'],
  description: 'The bell\'s inbox: collapsible sections for running background tasks, failures that need attention and notifications. Opens as a 25rem popover under the bell.',
  mui: 'Popover', defaults: { scenario: 'running', foot: true },
  render: p => <NcDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ scenario, foot }) => ({ open: '{open}', anchorEl: '{bell}', onClose: '{close}', sections: '{sections}', footer: foot ? '{<Link>See all activity</Link>}' : undefined }),
  matrices: [{ id: 'scenario', title: 'Content', rows: { prop: 'scenario', label: 'Content', options: [{ value: 'running', label: 'Task running', description: 'In progress section with a TaskItem.' }, { value: 'failed', label: 'Task failed', description: 'Needs attention, with Retry.' }, { value: 'notes', label: 'Notifications only' }] }, cols: ONE }],
  playground: [sel('scenario', 'Content', [{ value: 'running', label: 'Task running' }, { value: 'failed', label: 'Task failed' }, { value: 'notes', label: 'Notifications only' }]), { kind: 'toggle', prop: 'foot', label: 'Footer link' }],
  usage: { anatomy: [['Header', 'Title and close'], ['Section', 'Uppercase toggle with count, optional note'], ['NotificationItem', 'Icon tile, title, time, description, one action; unread tinted'], ['TaskItem', 'Stage, progress bar, caveat, actions'], ['Footer', 'Link to all activity']],
    when: ['Background tasks and system notifications'], whenNot: ['Confirming an action just taken: use Toast'], dos: ['Keep one action per item', 'Put failures in their own section at the top'], donts: ["Don't remove a running task until it ends"],
    accessibility: ['A labelled dialog; section toggles are buttons with aria-expanded; unread items say "Unread"'] },
};
export default notificationCenter;
