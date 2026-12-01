/** segmented-control: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, SEGS } from '../../../../../apps/docs/src/demo/navigation';

const segmented: DocModel = {
  id: 'segmented-control', name: 'Segmented control', level: 'molecule', component: 'SegmentedControl', exports: ['SegmentedControl', 'SegmentItem'], api: ['SegmentedControlProps', 'SegmentItem'],
  description: 'Pick one view or filter from two to five options. Three looks from the product: neutral, bordered (Figma button group) and dark.',
  mui: 'ToggleButtonGroup (exclusive)', figma: { page: 'Button groups', node: '16:399' },
  defaults: { variant: 'neutral', size: 'sm', label: 'Show' },
  render: p => <UI.SegmentedControl items={SEGS} {...P(p)} />,
  toProps: r => ({ ...r, items: '{items}' }),
  matrices: [{ id: 'variants', title: 'Variant × state', description: 'Hover and focus on the first unselected segment.', rows: { prop: 'variant', label: 'Variant', options: [
    { value: 'neutral', label: 'Neutral', description: 'Sub-views inside a tab.' }, { value: 'bordered', label: 'Bordered', description: 'Toolbars: date ranges, view switches.' },
    { value: 'dark', label: 'Dark', description: 'Onboarding and payment-method steps.' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm · 2.25rem' }, { value: 'md', label: 'md · 2.5rem' }], measure: [{ label: 'Height', prop: 'height', target: '.MuiToggleButtonGroup-root' }] },
  configurations: { title: 'Content', items: [
    { label: 'Icons', description: 'Icon before text.', props: {}, render: () => <UI.SegmentedControl label="View" variant="bordered" items={[{ value: 'l', label: 'List', icon: 'menu' }, { value: 'g', label: 'Grid', icon: 'grid' }]} />, code: 'items={[{ value: "l", label: "List", icon: "menu" }, …]}' },
    { label: 'Icon only', description: 'Label becomes the accessible name.', props: {}, render: () => <UI.SegmentedControl label="View" variant="bordered" items={[{ value: 'l', label: 'List', icon: 'menu', iconOnly: true }, { value: 'g', label: 'Grid', icon: 'grid', iconOnly: true }]} />, code: '{ value, label: "List", icon: "menu", iconOnly: true }' },
    { label: 'Dots', description: 'Figma "Dot leading".', props: {}, render: () => <UI.SegmentedControl label="Status" variant="bordered" items={[{ value: 'a', label: 'Active', dot: 'success' }, { value: 'p', label: 'Pending', dot: 'warning' }]} />, code: '{ value, label, dot: "success" }' },
    { label: 'Full width', description: 'Dark steps fill the row.', props: {}, render: () => <div style={{ width: '28rem' }}><UI.SegmentedControl fullWidth label="Section" variant="dark" items={[{ value: 'p', label: 'Personal info' }, { value: 'm', label: 'Payment method' }, { value: 't', label: 'Tax withholding' }]} /></div>, code: '<SegmentedControl fullWidth variant="dark" … />' },
  ] },
  playground: [sel('variant', 'Variant', [{ value: 'neutral', label: 'Neutral' }, { value: 'bordered', label: 'Bordered' }, { value: 'dark', label: 'Dark' }]), sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]),
    { kind: 'toggle', prop: 'fullWidth', label: 'Full width' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: {
    anatomy: [['Track', 'Grey (neutral), border (bordered) or white (dark)'], ['Segment', 'Label, optional icon, dot or count'], ['Active', 'White, tinted or dark']],
    when: ['Switching a view or filter in place'], whenNot: ['Navigating between pages or panels: use Tabs', 'More than five options: use Select'],
    dos: ['Keep labels short and parallel'], donts: ["Don't mix variants on one page"],
    accessibility: ['Toggle buttons with aria-pressed inside a named group', 'Icon-only segments are named by label'],
  },
  conflicts: [{ item: 'Variants', figma: 'Bordered button group only', product: 'Neutral, bordered and dark all appear in 2+ prototypes', kept: 'All three' }],
};
export default segmented;
