/** change-summary: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W } from '../../../../../apps/docs/src/demo/feedback';

const changeSummary: DocModel = {
  id: 'change-summary', name: 'Change summary', level: 'molecule', component: 'ChangeSummary', exports: ['ChangeSummary'], api: ['ChangeSummaryProps'],
  description: 'The old value struck through with its end date, then the new value in blue with its dates. Shown before saving an assignment change.',
  mui: 'Custom', defaults: { variant: 'box', title: 'Change' },
  render: p => { const { first, ...r } = p as { first?: boolean }; return W(<UI.ChangeSummary {...P(r)} from={first ? undefined : { label: 'Standard vacation 4%', note: 'Ends Oct 31, 2026' }} to={{ label: 'Union vacation 6%', note: 'Nov 1 – Dec 31, 2026' }} />, 28); },
  toProps: ({ first, ...r }) => ({ ...r, from: first ? undefined : '{{ label: "Standard vacation 4%", note: "Ends Oct 31, 2026" }}', to: '{{ label: "Union vacation 6%", note: "Nov 1 – Dec 31, 2026" }}' }),
  matrices: [{ id: 'variants', title: 'Variant × change', rows: { prop: 'variant', label: 'Variant', options: [{ value: 'box', label: 'Box', description: 'In a modal before saving.' }, { value: 'inline', label: 'Inline', description: 'In a table cell.' }] },
    cols: { kind: 'prop', prop: 'first', label: 'Change', options: [{ value: false, label: 'Replace' }, { value: true, label: 'First assignment' }] } }],
  playground: [sel('variant', 'Variant', [{ value: 'box', label: 'Box' }, { value: 'inline', label: 'Inline' }]), { kind: 'toggle', prop: 'first', label: 'First assignment' }],
  usage: { anatomy: [['Old', 'Struck through, grey'], ['End date', 'Red'], ['New', 'Blue, semibold'], ['Dates', 'Grey']], when: ['Confirming a change to an assignment, policy or rate'], dos: ['Show both end and start dates'], donts: ["Don't rely on colour alone; screen readers hear \"Current\" and \"New\""], accessibility: ['Hidden "Current:" and "New:" labels'] },
};
export default changeSummary;
