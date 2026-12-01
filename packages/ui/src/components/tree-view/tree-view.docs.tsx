/** tree-view: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { ONE, TreeDemo } from '../../../../../apps/docs/src/demo/gaps';

const treeView: DocModel = {
  id: 'tree-view', name: 'Tree view', level: 'organism', component: 'TreeView', exports: ['TreeView', 'TreeNode'], api: ['TreeViewProps', 'TreeNode'],
  description: 'Hierarchies to browse or pick from: jobs → cost codes, unions → locals, nested settings. Checkboxes pick branches; drag to reorder (Pro).',
  mui: 'MUI X RichTreeViewPro', defaults: { checkboxes: false },
  render: p => <TreeDemo key={JSON.stringify(p)} {...p} />,
  toProps: r => ({ ...r, label: 'Jobs and cost codes', items: '{jobs}', selected: '{selected}', onSelect: '{setSelected}' }),
  matrices: [{ id: 'mode', title: 'Selection', rows: { prop: 'checkboxes', label: 'Selection', options: [{ value: false, label: 'Navigate', description: 'One item at a time.' }, { value: true, label: 'Checkboxes', description: 'Pick branches; parents follow children.' }] }, cols: ONE }],
  configurations: { title: 'Configurations', items: [{ label: 'Reorderable', description: 'Drag items to reorder or move them under another parent (Pro).', props: { reorderable: true } }] },
  playground: [{ kind: 'toggle', prop: 'checkboxes', label: 'Checkboxes' }, { kind: 'toggle', prop: 'reorderable', label: 'Reorderable' }],
  usage: { anatomy: [['Branch', 'Chevron, label'], ['Leaf', 'Label, indented'], ['Selected', 'Blue tint'], ['Checkboxes', 'Optional']], when: ['Data that is genuinely hierarchical'], whenNot: ['Flat lists: use List or Select', 'Tabular rows with a hierarchy: use DataTable treeData'], dos: ['Open the branch that holds the selection'], donts: ["Don't go deeper than four levels"],
    accessibility: ['role="tree" with arrow-key navigation, typeahead and aria-expanded'] },
};
export default treeView;
