/** badge: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, BADGE_STATUS, BADGE_CATEGORY, BADGE_VARIANTS, sel } from '../../../../../apps/docs/src/demo/atoms';

const badge: DocModel = {
  id: 'badge', name: 'Badge', level: 'atom', component: 'Badge', exports: ['Badge', 'StatusBadge', 'STATUS'], api: ['BadgeProps'],
  description: 'A badge shows a status, a count, a category or a removable value. Four variants, pill or square, three sizes, eleven colours.',
  mui: 'Chip', figma: { page: 'Badges', node: '1046:3819' },
  defaults: { children: 'Label', color: 'success', variant: 'subtle', shape: 'pill', size: 'md' }, childrenProp: 'children',
  render: p => <UI.Badge {...P(p)} />,
  // Icon-only badges have no visible text: the label prop names them, so the code omits children.
  toProps: p => (p.iconOnly ? { ...p, children: undefined } : p),
  matrices: [
    { id: 'status', title: 'Status colour × variant', description: 'Status colours carry meaning. Use the same colour for the same status everywhere (StatusBadge does this for you).',
      rows: { prop: 'color', label: 'Colour', options: BADGE_STATUS }, cols: { kind: 'prop', prop: 'variant', label: 'Variant', options: BADGE_VARIANTS }, fixed: { dot: true } },
    { id: 'category', title: 'Category colour × variant', description: 'Category colours label groups such as earning types or departments. They say nothing about status.',
      rows: { prop: 'color', label: 'Colour', options: BADGE_CATEGORY }, cols: { kind: 'prop', prop: 'variant', label: 'Variant', options: BADGE_VARIANTS } },
    { id: 'shape', title: 'Shape × size', description: 'Pills are fully rounded; squares have 0.375rem corners. Counts of up to three characters become circles on a pill.',
      rows: { prop: 'shape', label: 'Shape', options: [{ value: 'pill', label: 'Pill', description: 'Statuses and counts.' }, { value: 'square', label: 'Square', description: 'Categories, table cells, tab counts.' }] },
      cols: { kind: 'prop', prop: 'size', label: 'Size', options: [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }] }, fixed: { color: 'information' } },
  ],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm', description: '0.75rem text. Tables, tab counts.' }, { value: 'md', label: 'md', description: '0.875rem text. Default.' }, { value: 'lg', label: 'lg', description: '0.875rem text, roomier. Page headers.' }],
    measure: [{ label: 'Height', prop: 'height' }, { label: 'Padding (x)', prop: 'padding-left' }, { label: 'Text', prop: 'font-size' }] },
  configurations: { title: 'Content', items: [
    { label: 'Text', description: 'Default.', props: {} },
    { label: 'Dot', description: 'Status that changes over time.', props: { dot: true } },
    { label: 'Leading icon', description: 'Adds meaning to the label.', props: { leadingIcon: 'arrow-up', children: '12%' } },
    { label: 'Trailing icon', description: 'Direction or link.', props: { trailingIcon: 'arrow-right' } },
    { label: 'Avatar', description: 'A person.', props: { avatar: { name: 'Olivia Rhye' }, children: 'Olivia', color: 'neutral' } },
    { label: 'Removable', description: 'Selected values and filters.', props: { onRemove: () => {}, color: 'neutral' } },
    { label: 'Count', description: 'Numbers; above max shows 99+.', props: { children: 8, variant: 'bold', color: 'information' } },
    { label: 'Count over max', description: 'max defaults to 99.', props: { children: 150, variant: 'bold', color: 'danger' } },
    { label: 'Icon only', description: 'Needs a label for screen readers.', props: { iconOnly: true, leadingIcon: 'plus', label: 'Add' } },
  ] },
  playground: [sel('color', 'Colour', [...BADGE_STATUS, ...BADGE_CATEGORY]), sel('variant', 'Variant', BADGE_VARIANTS), sel('shape', 'Shape', [{ value: 'pill', label: 'Pill' }, { value: 'square', label: 'Square' }]),
    sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]), { kind: 'text', prop: 'children', label: 'Text or count' }, { kind: 'toggle', prop: 'dot', label: 'Dot' },
    { kind: 'icon', prop: 'leadingIcon', label: 'Leading icon' }, { kind: 'icon', prop: 'trailingIcon', label: 'Trailing icon' }],
  usage: {
    anatomy: [['Container', 'Pill (full radius) or square (0.375rem), 1px border (0.0938rem outline)'], ['Dot', '0.375rem; 0.5rem on modern'], ['Label', '0.75rem (sm) or 0.875rem medium'], ['Icon', '0.75rem'], ['Remove', 'X button']],
    when: ['Status of a record', 'Counts on tabs, filters and navigation', 'Category labels', 'Removable selected values'],
    whenNot: ['An action: Button', 'A filter that opens a picker: Filter chip'],
    dos: ['StatusBadge for standard statuses', 'bold for counts that need attention', 'square for categories inside tables'],
    donts: ['Category colours for status', 'Badges as buttons', 'Long sentences in a badge'],
    accessibility: ['The text carries the meaning; colour is secondary', 'Counts and icon-only badges take a label', 'The remove button is named "Remove <text>"'],
  },
  conflicts: [{ item: 'Neutral colours', figma: 'Untitled grey (#f9fafb / #eaecf0 / #344054)', product: 'Slate (#f8fafc / #e3e8ef / #364152)', kept: 'Slate (decided)' },
    { item: 'Heights', figma: '1.375 / 1.5 / 1.75rem (18 and 1.25rem line height)', product: 'Lozenge about 1.1875 / 1.3125rem (tighter line height)', kept: 'Figma (decided)' },
    { item: 'Bold fill', figma: 'Not in Figma', product: 'Solid count fill (600)', kept: '600, or 700 where white text is under 4.5:1 (success, warning, blue light, pink, orange)' }],
};
export default badge;
