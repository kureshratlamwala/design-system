/** breadcrumbs: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, CRUMBS } from '../../../../../apps/docs/src/demo/navigation';

const crumbs: DocModel = {
  id: 'breadcrumbs', name: 'Breadcrumbs', level: 'molecule', component: 'Breadcrumbs', exports: ['Breadcrumbs', 'Crumb'], api: ['BreadcrumbsProps', 'Crumb'],
  description: 'Where this page sits in nested settings. The last crumb is the current page; long trails collapse in the middle.',
  mui: 'Breadcrumbs', figma: { page: 'Breadcrumbs', node: '43:3087' },
  defaults: { separator: 'chevron' },
  render: p => <UI.Breadcrumbs items={CRUMBS} {...P(p)} />,
  toProps: r => ({ ...r, items: '{crumbs}' }),
  matrices: [{ id: 'states', title: 'Separator × state', description: 'Hover and focus on the first crumb.', rows: { prop: 'separator', label: 'Separator', options: [{ value: 'chevron', label: 'Chevron', description: 'Default.' }, { value: 'slash', label: 'Slash', description: 'Figma alternative.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Collapsed', description: 'More than maxItems: the middle becomes "…" (click to expand).', props: {}, render: () => <UI.Breadcrumbs maxItems={3} items={[{ label: 'Settings' }, { label: 'Payroll' }, { label: 'Union' }, { label: 'CAKCA Work' }, { label: 'New benefit' }]} />, code: '<Breadcrumbs maxItems={3} items={…} />' },
    { label: 'Text only', description: 'No home icon.', props: {}, render: () => <UI.Breadcrumbs items={[{ label: 'Reports' }, { label: 'General ledger' }]} />, code: '<Breadcrumbs items={[{ label: "Reports" }, { label: "General ledger" }]} />' },
  ] },
  playground: [sel('separator', 'Separator', [{ value: 'chevron', label: 'Chevron' }, { value: 'slash', label: 'Slash' }]), { kind: 'number', prop: 'maxItems', label: 'Max items', min: 2, max: 8 }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: {
    anatomy: [['Crumb', 'Link or button, 0.875rem semibold grey'], ['Separator', 'Chevron or slash'], ['Current', 'Blue, aria-current="page"']],
    when: ['Pages three or more levels deep'], whenNot: ['Top-level pages', 'Steps: use Stepper'],
    dos: ['Use page titles as crumb labels'], donts: ["Don't make the current page a link"],
    accessibility: ['nav aria-label="Breadcrumb" with an ordered list', 'The current page has aria-current="page"'],
  },
};
export default crumbs;
