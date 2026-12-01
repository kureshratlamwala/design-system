/** wizard: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, ONE, STEPS, WizardDemo } from '../../../../../apps/docs/src/demo/specialised';

const wizard: DocModel = {
  id: 'wizard', wide: true, name: 'Wizard', level: 'organism', component: 'Wizard', exports: ['Wizard', 'StepDots', 'WizardStep'], api: ['WizardProps', 'WizardStep', 'StepDotsProps'],
  description: 'A multi-step task: stepper on top, the step\'s content, then a footer with "Prev: step", progress dots and "Next: step". Full page or inside a panel.',
  mui: 'Stepper + Buttons', defaults: { layout: 'page', start: 1 },
  render: p => <WizardDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ start, ...r }) => ({ steps: '{steps}', current: '{step}', onStepChange: '{setStep}', onCancel: '{close}', onFinish: '{save}', ...r }),
  matrices: [{ id: 'step', title: 'Step', fixed: { layout: 'page' }, rows: { prop: 'start', label: 'Step', options: [{ value: 0, label: 'First', description: 'Cancel on the left.' }, { value: 2, label: 'Middle', description: 'Done steps are clickable; "Prev: step".' }, { value: 5, label: 'Last', description: 'The finish label replaces Next.' }] }, cols: ONE }],
  configurations: { title: 'Layouts', items: [{ label: 'Panel', description: 'Inside a SidePanel or Modal: padded step bar, scrolling body, padded footer.', props: { layout: 'panel', start: 2 } }] },
  playground: [sel('layout', 'Layout', [{ value: 'page', label: 'Page' }, { value: 'panel', label: 'Panel' }]), sel('start', 'Step', STEPS.map((s, i) => ({ value: i, label: s.label }))), { kind: 'toggle', prop: 'nextDisabled', label: 'Next disabled' }],
  usage: { anatomy: [['Stepper', 'Full width; done steps clickable'], ['Body', 'The step\'s fields'], ['Footer', 'Cancel or "Prev: step" · dots · "Next: step" or the finish label']],
    when: ['Setup that needs several dependent decisions'], whenNot: ['One form: use a Modal or a page with FormSections'], dos: ['Name the next step on the button', 'Validate before Next'], donts: ["Don't skip ahead past invalid steps"],
    accessibility: ['The section is named by the current step; dots announce "Step n of m"'] },
};
export default wizard;
