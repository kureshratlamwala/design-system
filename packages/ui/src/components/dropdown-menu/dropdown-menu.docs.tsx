/** dropdown-menu: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, MENU_ITEMS } from '../../../../../apps/docs/src/demo/navigation';

const dropdown: DocModel = {
  id: 'dropdown-menu', name: 'Dropdown menu', level: 'molecule', component: 'DropdownMenu', exports: ['DropdownMenu', 'Popup', 'DropdownItem'], api: ['DropdownMenuProps', 'DropdownItem', 'PopupProps'],
  description: 'Actions behind a button: More, Export, row actions. Items can have an icon, a description, a shortcut, a divider or a destructive style. Popup is the same anchored panel for a small form.',
  mui: 'Menu + MenuItem (Popup: Popover)', figma: { page: 'Dropdowns', node: '5483:267279', note: 'Dropdown' },
  defaults: { trig: 'button', align: 'end' },
  render: p => { const { trig, open, header, ...r } = p as { trig?: string; open?: boolean; header?: boolean };
    return <UI.DropdownMenu key={String(open)} defaultOpen={!!open} items={MENU_ITEMS} header={header ? { title: 'Olivia Rhye', subtitle: 'olivia@lumberfi.com', avatar: { name: 'Olivia Rhye' } } : undefined} {...P(r)}
      trigger={t => trig === 'icon' ? <UI.IconButton {...t} icon="more-vertical" label="Actions" hierarchy="secondary-gray" /> : <UI.Button {...t} hierarchy="secondary-gray" trailingIcon="chevron-down">Actions</UI.Button>} />; },
  toProps: ({ trig, open: _o, header, ...r }) => ({ ...r, items: '{items}', header: header ? '{{ title, subtitle, avatar }}' : undefined, trigger: trig === 'icon' ? '{t => <IconButton {...t} icon="more-vertical" label="Actions" />}' : '{t => <Button {...t} trailingIcon="chevron-down">Actions</Button>}' }),
  matrices: [{ id: 'triggers', title: 'Triggers', rows: { prop: 'trig', label: 'Trigger', options: [
    { value: 'button', label: 'Button', description: 'Labelled menus: Actions, Export.' }, { value: 'icon', label: 'Icon button', description: 'Row and card actions (⋮).' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Menu contents', description: 'Open the menus in the playground to see each.', items: [
    { label: 'Items', description: 'Icon, label, optional description and shortcut; a divider before destructive items.', props: {}, render: () => <code className="ds-mono ds-small">{'{ id, label, icon, description, shortcut, destructive, divider, disabled, onSelect }'}</code>, code: 'items={[{ id: "edit", label: "Edit", icon: "edit" }, { id: "del", label: "Delete", destructive: true, divider: true }]}' },
    { label: 'Header', description: 'Figma "Dropdown list header": the account menu.', props: { header: true } },
    { label: 'Popup', description: 'A small form anchored to a button (filters, quick edits).', props: {}, render: () => <UI.Popup title="Hours" trigger={t => <UI.Button {...t} hierarchy="secondary-gray">Edit hours</UI.Button>}>{close => <div style={{ display: 'grid', gap: '0.75rem' }}><UI.TextField label="Regular" defaultValue="8" suffix="hrs" format="number" /><UI.Button size="sm" onClick={close}>Apply</UI.Button></div>}</UI.Popup>,
      code: '<Popup title="Hours" trigger={t => <Button {...t}>Edit hours</Button>}>{close => …}</Popup>' },
  ] },
  playground: [sel('trig', 'Trigger', [{ value: 'button', label: 'Button' }, { value: 'icon', label: 'Icon button' }]), sel('align', 'Align', [{ value: 'end', label: 'End' }, { value: 'start', label: 'Start' }]),
    { kind: 'toggle', prop: 'header', label: 'Header' }, { kind: 'toggle', prop: 'open', label: 'Open' }],
  usage: {
    anatomy: [['Trigger', 'Button or IconButton'], ['Menu', '12.5rem min, overlay shadow'], ['Item', 'Icon, label, description, shortcut'], ['Divider', 'Before destructive items'], ['Header', 'Optional account block']],
    when: ['Three or more related actions', 'Row actions in tables'], whenNot: ['Choosing a value: use Select', 'One or two actions: show buttons'],
    dos: ['Put destructive items last, after a divider', 'Use verbs: Edit, Duplicate, Export'], donts: ["Don't nest menus", "Don't hide the page's main action in a menu"],
    accessibility: ['The trigger gets aria-haspopup="menu" and aria-expanded', 'Arrow keys move, Enter picks, Escape closes and returns focus'],
  },
  conflicts: [{ item: 'Item text', figma: '0.875rem medium, 0.5rem 0.625rem padding', product: '0.875rem medium, 0.625rem 0.75rem padding, 0.375rem radius', kept: 'Product' }],
};
export default dropdown;
