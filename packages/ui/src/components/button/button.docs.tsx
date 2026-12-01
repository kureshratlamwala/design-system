/** button: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, HIERARCHIES, BTN_SIZES, sel } from '../../../../../apps/docs/src/demo/atoms';

const button: DocModel = {
  id: 'button', name: 'Button', level: 'atom', component: 'Button', exports: ['Button', 'ButtonGroup'], api: ['ButtonProps', 'ButtonGroupProps'],
  description: 'A button triggers an action. Seven Figma hierarchies, a destructive flag, five sizes, and leading or trailing icons or a dot.',
  mui: 'Button', figma: { page: 'Buttons', node: '1:1183' },
  defaults: { children: 'Button CTA', hierarchy: 'primary', size: 'md' }, childrenProp: 'children',
  render: p => <UI.Button {...P(p)} />,
  matrices: [
    { id: 'states', title: 'Hierarchy × state', description: 'Each cell is the real component in that state. Hover, pressed and focus are rendered without interaction so they can be compared side by side.',
      rows: { prop: 'hierarchy', label: 'Hierarchy', options: HIERARCHIES }, cols: { kind: 'state', states: ['default', 'hover', 'pressed', 'focus', 'disabled', 'loading'] } },
    { id: 'destructive', title: 'Destructive × state', description: 'destructive switches any hierarchy to the error colours. Use it for delete, remove and other irreversible actions.',
      rows: { prop: 'hierarchy', label: 'Hierarchy', options: HIERARCHIES.filter(h => h.value !== 'tertiary-color' && h.value !== 'link-gray').map(h => ({ ...h, description: undefined })) },
      cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] }, fixed: { destructive: true, children: 'Delete' } },
  ],
  sizes: { prop: 'size', options: BTN_SIZES, measure: [{ label: 'Height', prop: 'height' }, { label: 'Padding (x)', prop: 'padding-left' }, { label: 'Text', prop: 'font-size' }, { label: 'Icon', prop: 'width', target: 'svg' }], fixed: { leadingIcon: 'plus' } },
  configurations: { title: 'Icons and content', description: 'Icons are 1rem at xs and sm, 1.25rem from md up, 0.5rem from the label.', items: [
    { label: 'Text only', description: 'Default.', props: {} },
    { label: 'Leading icon', description: 'Reinforces the action: Add, Download.', props: { leadingIcon: 'plus' } },
    { label: 'Trailing icon', description: 'Opens something: a menu (chevron) or a new tab.', props: { trailingIcon: 'chevron-down' } },
    { label: 'Leading and trailing', description: 'Rare: an icon action that also opens a menu.', props: { leadingIcon: 'download', trailingIcon: 'chevron-down', children: 'Export' } },
    { label: 'Dot leading', description: 'A status dot before the label (Figma Dot leading).', props: { dot: true, children: 'Live' } },
    { label: 'Full width', description: 'Fills its container: narrow panels and mobile.', props: { fullWidth: true } },
    { label: 'Icon only', description: 'Use Icon button: it requires an accessible name.', props: {}, render: () => <UI.IconButton icon="plus" label="Add" hierarchy="primary" />, code: '<IconButton icon="plus" label="Add" hierarchy="primary" />' },
  ] },
  playground: [sel('hierarchy', 'Hierarchy', HIERARCHIES), { kind: 'toggle', prop: 'destructive', label: 'Destructive' }, sel('size', 'Size', BTN_SIZES), { kind: 'state', label: 'State', states: ['default', 'hover', 'pressed', 'focus', 'disabled', 'loading'] },
    { kind: 'text', prop: 'children', label: 'Label' }, { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' }, { kind: 'icon', prop: 'trailingIcon', label: 'Trailing icon' }, { kind: 'toggle', prop: 'dot', label: 'Dot leading' }, { kind: 'toggle', prop: 'fullWidth', label: 'Full width' }],
  usage: {
    anatomy: [['Container', '0.5rem radius, xs shadow on bordered hierarchies'], ['Label', '0.875rem semibold (1rem at lg and xl)'], ['Leading icon or dot', 'Optional'], ['Trailing icon', 'Optional']],
    when: ['Any action the user takes'], whenNot: ['Navigating to another page: Link', 'Choosing an option: Radio group or Segmented control'],
    dos: ['One primary per region; put it last in the group', 'xs in table rows so rows keep their height', 'destructive for irreversible actions, with a confirmation'],
    donts: ['Two primaries side by side', 'Passing sx or styling an MUI Button directly', 'An icon-only Button: use Icon button'],
    accessibility: ['Real button element from MUI ButtonBase', 'Keyboard focus shows a 0.125rem brand outline', 'loading sets aria-busy and blocks clicks'],
  },
  conflicts: [
    { item: 'Primary hover', figma: 'Lighter blue #84adff', product: 'Darker blue #0040c1 (all payroll prototypes)', kept: 'Product' },
    { item: 'Focus', figma: 'Grey 0.25rem ring #e0e0e0', product: '0.125rem blue outline (meets WCAG focus visibility)', kept: 'Product' },
    { item: 'Tertiary and link colour text', figma: 'Grey #555 (Figma Primary ramp is grey)', product: 'Lumber blue', kept: 'Product' },
    { item: 'Text button height', figma: '2.0625 / 2.3125 / 2.4375 / 2.6875rem (line-height normal)', product: '2.25 / 2.5 / 2.75 / 3rem, equal to icon-only sizes', kept: 'Product' },
  ],
};
export default button;
