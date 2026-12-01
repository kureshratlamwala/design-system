/** status-menu-button: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { StatusDemo } from '../../../../../apps/docs/src/demo/feedback';

const statusMenu: DocModel = {
  id: 'status-menu-button', name: 'Status menu button', level: 'molecule', component: 'StatusMenuButton', exports: ['StatusMenuButton', 'StatusOption'], api: ['StatusMenuButtonProps', 'StatusOption'],
  description: 'A status pill (dot, label, chevron) that changes the status from a menu: "Enabled ▾" in a panel header.',
  mui: 'Custom button + DropdownMenu', defaults: {}, render: p => <StatusDemo {...p} />, toProps: ({ k: _k, ...r }) => ({ ...r, label: 'Employee status', value: '{status}', options: '{options}', onChange: '{setStatus}' }),
  matrices: [{ id: 'states', title: 'States', rows: { prop: 'k', label: 'Status', options: [{ value: 'enabled', label: 'Enabled' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } }],
  playground: [{ kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }],
  usage: { anatomy: [['Dot', 'Status colour'], ['Label', 'Current status'], ['Chevron', 'Opens the menu']], when: ['A record’s status people can change in place'], whenNot: ['Read-only status: use StatusBadge'], dos: ['Confirm destructive changes (Terminate) in a modal'], donts: ["Don't use it in table rows; open the panel instead"], accessibility: ['Named "Employee status: Enabled. Change"; the menu follows DropdownMenu rules'] },
};
export default statusMenu;
