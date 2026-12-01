/** stepper: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, StepperDemo } from '../../../../../apps/docs/src/demo/navigation';

const stepper: DocModel = {
  id: 'stepper', name: 'Stepper', level: 'molecule', component: 'Stepper', exports: ['Stepper', 'StepItem'], api: ['StepperProps', 'StepItem'],
  description: 'Where people are in a multi-step task. Numbers turn into checks; done steps can be revisited. Horizontal for wizard headers, vertical for side panels.',
  mui: 'Stepper + Step + StepLabel', figma: { page: 'Progress steps', node: '53:1288' },
  defaults: { current: 1, orientation: 'horizontal' },
  render: p => <StepperDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ desc: _d, clickable, ...r }) => ({ ...r, steps: '{steps}', onStepClick: clickable ? '{goTo}' : undefined }),
  matrices: [{ id: 'progress', title: 'Progress', rows: { prop: 'current', label: 'Current step', options: [
    { value: 0, label: 'First', description: 'Nothing done yet.' }, { value: 1, label: 'Middle', description: 'Done steps show a check.' }, { value: 3, label: 'Finished', description: 'All done.' }] },
    cols: { kind: 'prop', prop: 'orientation', label: 'Orientation', options: [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical', props: { desc: true } }] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Supporting text', description: 'Figma "text + supporting text".', props: { desc: true } },
    { label: 'Stretch', description: 'Connectors fill the row (wizard headers).', props: { stretch: true } },
    { label: 'Clickable', description: 'Go back to done steps.', props: { clickable: true, current: 2 } },
  ] },
  playground: [sel('orientation', 'Orientation', [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }]), { kind: 'number', prop: 'current', label: 'Current step', min: 0, max: 3 },
    { kind: 'toggle', prop: 'desc', label: 'Supporting text' }, { kind: 'toggle', prop: 'stretch', label: 'Stretch' }, { kind: 'toggle', prop: 'clickable', label: 'Clickable' }],
  usage: {
    anatomy: [['Dot', '1.5rem; number, current ring, or check'], ['Label', '1rem medium; grey until reached'], ['Supporting text', 'Optional'], ['Connector', '3rem, or stretched']],
    when: ['Tasks of three to six steps that must happen in order'], whenNot: ['Views people move between freely: use Tabs'],
    dos: ['Name steps by what people do there'], donts: ["Don't let people skip ahead past required steps"],
    accessibility: ['The current step has aria-current="step"; done steps announce "(done)"', 'Clickable done steps are buttons'],
  },
  conflicts: [{ item: 'Step icon', figma: 'Featured-icon circles with icons', product: 'Numbered 1.5rem dots, checks when done', kept: 'Product' }],
};
export default stepper;
