/** overlay: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, ONE, OverlayDemo } from '../../../../../apps/docs/src/demo/specialised';

const overlay: DocModel = {
  id: 'overlay', name: 'Overlay', level: 'molecule', component: 'Overlay', exports: ['Overlay'], api: ['OverlayProps'],
  description: 'The blanket scrim (#111927 at 30%) behind modals and side panels. Both draw it for you and can turn it off (overlay={false}); use Overlay directly for blocking loaders.',
  mui: 'Backdrop', defaults: { content: 'none' },
  render: p => <OverlayDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ content }) => ({ open: '{busy}', onClick: content === 'loader' ? undefined : '{close}', children: content === 'loader' ? '{<Spinner label="Calculating payroll" />}' : undefined }),
  matrices: [{ id: 'content', title: 'Content', description: 'Click the scrim to dismiss it, as a modal does.', rows: { prop: 'content', label: 'Content', options: [{ value: 'none', label: 'Scrim only', description: 'What Modal and SidePanel draw behind themselves.' }, { value: 'loader', label: 'Blocking loader', description: 'A spinner over the page while it recalculates.' }] }, cols: ONE }],
  configurations: { title: 'Scope', items: [{ label: 'Contained', description: 'contained: covers its positioned parent (a card or section) instead of the page.', props: { content: 'loader' } }] },
  playground: [sel('content', 'Content', [{ value: 'none', label: 'Scrim only' }, { value: 'loader', label: 'Blocking loader' }])],
  usage: { anatomy: [['Scrim', 'color.blanket, layer.blanket'], ['Content', 'Optional, centred']], when: ['Blocking the page while something must finish', 'Behind custom overlays'], whenNot: ['Modals and side panels: they draw their own (overlay prop)'],
    dos: ['Say what is happening in the loader label'], donts: ["Don't stack overlays"], accessibility: ['The scrim alone is hidden from assistive tech; a loader inside is announced by its label'] },
};
export default overlay;
