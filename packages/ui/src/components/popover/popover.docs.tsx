/** popover: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, ONE } from '../../../../../apps/docs/src/demo/gaps';

const popover: DocModel = {
  id: 'popover', name: 'Popover', level: 'molecule', component: 'Popover', exports: ['Popover'], api: ['PopoverProps'],
  description: 'Small non-modal content next to its trigger: details, help, a short form. For actions use DropdownMenu; for blocking tasks use Modal.',
  mui: 'Popover', defaults: { title: 'Overtime rule', footer: false },
  render: p => { const { footer, ...r } = p as { footer?: boolean }; return <UI.Popover {...P(r)} trigger={t => <UI.Button {...t} hierarchy="secondary-gray" trailingIcon="chevron-down">Overtime rule</UI.Button>}
    footer={footer ? close => <><UI.Button size="sm" hierarchy="secondary-gray" onClick={close}>Cancel</UI.Button><UI.Button size="sm" onClick={close}>Apply</UI.Button></> : undefined}>
    {footer ? <UI.NumberField label="Daily overtime after" format="hours" defaultValue={8} step={0.5} /> : 'Hours over 8 in a day and 40 in a week are paid at 1.5×. Set by the Carpenters Local 22 agreement.'}</UI.Popover>; },
  toProps: ({ footer, ...r }) => ({ trigger: '{props => <Button {...props}>Overtime rule</Button>}', ...r, footer: footer ? '{close => <Button onClick={close}>Apply</Button>}' : undefined }),
  matrices: [{ id: 'content', title: 'Content', description: 'Click the trigger to open.', rows: { prop: 'footer', label: 'Content', options: [{ value: false, label: 'Details', description: 'Read-only text.' }, { value: true, label: 'Short form', description: 'A field with Cancel / Apply.' }] }, cols: ONE }],
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, { kind: 'toggle', prop: 'footer', label: 'Form with footer' }],
  usage: { anatomy: [['Head', 'Title and close'], ['Body', 'Text or a field or two'], ['Footer', 'Optional actions']], when: ['Context that does not deserve a modal'], whenNot: ['Choosing an action: use DropdownMenu', 'Blocking tasks: use Modal'], dos: ['Keep it under 20rem wide'], donts: ["Don't put tables in a popover"], accessibility: ['A labelled dialog; focus moves in and returns to the trigger; Escape closes'] },
};
export default popover;
