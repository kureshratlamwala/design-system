/** timeline: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, TL } from '../../../../../apps/docs/src/demo/specialised';

const timeline: DocModel = {
  id: 'timeline', name: 'Timeline', level: 'organism', component: 'Timeline', exports: ['Timeline', 'TimelineItem'], api: ['TimelineProps', 'TimelineItem'],
  description: 'An ordered history, newest first: push history, audit trails, payout history. A rail with tone dots, or compact rows in a box.',
  mui: 'Custom (ol)', defaults: { variant: 'rail', current: true },
  render: p => { const { current, ...r } = p as { current?: boolean }; return <div style={{ width: '26rem' }}><UI.Timeline {...P(r)} items={TL(!!current)} /></div>; },
  toProps: ({ current, ...r }) => ({ ...r, items: '{history}' }),
  matrices: [{ id: 'variant', title: 'Variant × latest entry', rows: { prop: 'variant', label: 'Variant', options: [{ value: 'rail', label: 'Rail', description: 'Status, title, description, time, extra content.' }, { value: 'list', label: 'List', description: 'Title and time in bordered rows.' }] },
    cols: { kind: 'prop', prop: 'current', label: 'Latest', options: [{ value: false, label: 'All equal' }, { value: true, label: 'Current entry', description: 'Larger dot with a tone ring.' }] } }],
  playground: [sel('variant', 'Variant', [{ value: 'rail', label: 'Rail' }, { value: 'list', label: 'List' }]), { kind: 'toggle', prop: 'current', label: 'Current entry' }],
  usage: { anatomy: [['Rail', '0.125rem #e3e8ef line'], ['Dot', '0.625rem in the tone with a white halo; current 0.75rem with a ring'], ['Entry', 'Status badge, title 0.875rem/600, description, time 0.75rem']],
    when: ['A record of what happened and when'], whenNot: ['Steps still to do: use Stepper'], dos: ['Newest first', 'Pair tone with a status word'], donts: ["Don't use tone dots without text"],
    accessibility: ['An ordered list; the current entry says "(current)" to screen readers'] },
};
export default timeline;
