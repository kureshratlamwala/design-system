/** run-bar: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, Full } from '../../../../../apps/docs/src/demo/shell';

const subNav: DocModel = {
  id: 'run-bar', wide: true, name: 'Sub-navigation', level: 'organism', component: 'SubNavigation', exports: ['SubNavigation'], api: ['SubNavigationProps'],
  description: 'The grey sticky bar on payroll run and lifecycle pages: a back link, the run’s progress in the centre, and the page actions.',
  mui: 'Custom', defaults: { size: 'lg' },
  render: p => { const { m, ...r } = p as { m?: boolean }; return <Full><UI.SubNavigation back={{ label: 'Validation', onClick: () => {} }} center={<UI.Stepper steps={[{ id: 'd', label: 'Draft' }, { id: 's', label: 'Submitted' }, { id: 'p', label: 'Paid' }]} current={1} />}
    meta={m ? { title: 'Pay date Oct 30', subtitle: 'Weekly field crew' } : undefined} actions={<><UI.Button hierarchy="secondary-gray">Export</UI.Button><UI.Button>Submit payroll</UI.Button></>} {...P(r)} /></Full>; },
  toProps: ({ m, ...r }) => ({ ...r, back: '{{ label: "Validation", onClick: back }}', center: '{<Stepper steps={steps} current={1} />}', meta: m ? '{{ title: "Pay date Oct 30", subtitle: "Weekly field crew" }}' : undefined, actions: '{<Button>Submit payroll</Button>}' }),
  matrices: [{ id: 'sizes', title: 'Sizes', description: 'Below 92.5rem wide the back link collapses to an icon button, as here.', rows: { prop: 'size', label: 'Size', options: [{ value: 'lg', label: 'lg · 4rem', description: 'Payroll run pages.' }, { value: 'md', label: 'md · 3.5rem', description: 'Lifecycle flows (Union agent).' }] }, cols: { kind: 'state', states: ['default'] } }],
  configurations: { title: 'Configurations', items: [{ label: 'With meta', description: 'Pay date and group before the actions.', props: { m: true } }] },
  playground: [sel('size', 'Size', [{ value: 'lg', label: 'lg' }, { value: 'md', label: 'md' }]), { kind: 'toggle', prop: 'm', label: 'Meta' }],
  usage: { anatomy: [['Back', '"‹ Validation"; icon button below 92.5rem'], ['Centre', 'Stepper or status'], ['Meta', 'Optional two lines'], ['Actions', 'Primary last']],
    when: ['Multi-step pages that belong to one run or flow'], dos: ['Stick it under the top bar (stickyTop="4.5rem")'], donts: ["Don't repeat the page title in the bar"],
    accessibility: ['A labelled region; the back button keeps its name when it collapses to an icon'] },
  conflicts: [{ item: 'Height', figma: 'No component', product: '4rem (run) and 3.5rem (lifecycle)', kept: 'Both, as sizes' }],
};
export default subNav;
