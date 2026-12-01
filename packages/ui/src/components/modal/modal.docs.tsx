/** modal: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, ModalDemo } from '../../../../../apps/docs/src/demo/data';

const modal: DocModel = {
  id: 'modal', name: 'Modal', level: 'organism', component: 'Modal', exports: ['Modal'], api: ['ModalProps'],
  description: 'A focused task over the page: confirmations, short forms, review steps. Four widths; destructive confirmations use an alert dialog.',
  mui: 'Dialog', figma: { page: 'Modals', node: '172:4293' },
  defaults: { size: 'md', overlay: true },
  render: p => <ModalDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ tone, icon, foot, ...r }) => ({ open: '{open}', onClose: '{close}', title: tone === 'destructive' ? 'Delete pay group?' : 'Assign pay group', ...r, overlay: r.overlay === false ? '{false}' : undefined, tone: tone && tone !== 'default' ? tone : undefined, icon, footer: '{<><Button hierarchy="secondary-gray">Cancel</Button><Button>Assign</Button></>}', footerStart: foot ? '{<Checkbox label="Apply to future hires" />}' : undefined }),
  matrices: [{ id: 'tones', title: 'Tones', rows: { prop: 'tone', label: 'Tone', options: [
    { value: 'default', label: 'Default', description: 'Forms and review.' }, { value: 'destructive', label: 'Destructive', description: 'Confirms a delete; red primary; alertdialog.', props: { icon: 'trash', size: 'sm' } },
    { value: 'warning', label: 'Warning', description: 'Confirms something risky.', props: { icon: 'alert-triangle', size: 'sm' } }] }, cols: { kind: 'state', states: ['default'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 30rem', description: 'Confirmations.' }, { value: 'md', label: 'md · 37.5rem', description: 'Forms.' }, { value: 'lg', label: 'lg · 50rem', description: 'Review tables.' }, { value: 'xl', label: 'xl · 60rem', description: 'Pickers, wide review.' }], measure: [{ label: 'Width', prop: 'width', target: '.MuiDialog-paper' }] },
  configurations: { title: 'Configurations', items: [{ label: 'Footer start', description: 'A checkbox or step count on the left.', props: { foot: true } },
    { label: 'No overlay', description: 'overlay={false}: no scrim; the page stays visible and usable around a non-blocking dialog.', props: { overlay: false } }] },
  playground: [{ kind: 'toggle', prop: 'overlay', label: 'Overlay' }, sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }, { value: 'xl', label: 'xl' }]), sel('tone', 'Tone', [{ value: 'default', label: 'Default' }, { value: 'destructive', label: 'Destructive' }, { value: 'warning', label: 'Warning' }]), { kind: 'icon', prop: 'icon', label: 'Icon' }, { kind: 'toggle', prop: 'foot', label: 'Footer start' }, { kind: 'toggle', prop: 'dismissible', label: 'Dismissible' }],
  usage: { anatomy: [['Overlay', 'Blanket scrim (on by default); click closes when dismissible'], ['Header', 'Icon, title (1.125rem), description, close'], ['Body', 'Scrolls; menus inside open above the modal'], ['Footer', 'Actions right, primary last']], when: ['A short task that blocks the page until done'], whenNot: ['Reading detail: use SidePanel', 'Feedback: use Toast'],
    dos: ['Name the primary button with the verb (Assign, Delete)', 'Keep forms short; long ones belong on a page'], donts: ["Don't stack modals", "Don't put metadata in the footer"], accessibility: ['Focus moves in, is trapped, and returns to the trigger; Escape closes unless dismissible is false', 'Destructive confirmations are role="alertdialog"'] },
  conflicts: [{ item: 'Widths', figma: '25 / 30 / 40rem', product: '30 / 37.5 / 50 / 60rem', kept: 'Product' }],
};
export default modal;
