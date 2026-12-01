/** tag: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, toneOpts, ToggleTag } from '../../../../../apps/docs/src/demo/navigation';

const tag: DocModel = {
  id: 'tag', name: 'Tag', level: 'molecule', component: 'Tag', exports: ['Tag', 'TagGroup'], api: ['TagProps', 'TagGroupProps'],
  description: 'A compact value people can remove or switch on and off: chosen employees, keywords, applied values. Tags are not statuses; statuses are Badges.',
  mui: 'Custom (Chip look)', figma: { page: 'Tags', node: '3306:403749' },
  defaults: { text: 'Label', size: 'md', kind: 'removable' },
  render: p => { const { kind, ...r } = p as { kind?: string }; return kind === 'toggle' ? <ToggleTag key={String(p.selected)} {...r} /> : <UI.Tag {...P(r)} onRemove={kind === 'removable' ? () => {} : undefined} />; },
  toProps: ({ kind, c: _c, ...r }) => ({ ...r, onRemove: kind === 'removable' ? '{remove}' : undefined, onToggle: kind === 'toggle' ? '{setSelected}' : undefined }),
  matrices: [
    { id: 'content', title: 'Content × size', description: 'Figma tag contents, at each size.', rows: { prop: 'c', label: 'Content', options: [
      { value: 'text', label: 'Text', code: 'text="Label"' }, { value: 'avatar', label: 'Avatar', description: 'A person.', props: { avatar: { name: 'Olivia Rhye' }, text: 'Olivia Rhye' }, code: 'avatar={{ name }}' },
      { value: 'dot', label: 'Dot', description: 'A status colour.', props: { dot: 'success' }, code: 'dot="success"' }, { value: 'count', label: 'Count', props: { count: 5 }, code: 'count={5}' },
      { value: 'label', label: 'Label: value', description: 'Applied filter values.', props: { label: 'Pay group', text: 'Weekly' }, code: 'label="Pay group"' }] },
      cols: { kind: 'prop', prop: 'size', label: 'Size', options: [{ value: 'sm', label: 'sm · 1.5rem' }, { value: 'md', label: 'md · 1.75rem' }, { value: 'lg', label: 'lg · 2rem' }] } },
    { id: 'kinds', title: 'Kind × state', transpose: true, rows: { prop: 'kind', label: 'Kind', options: [
      { value: 'static', label: 'Static', description: 'Read-only.' }, { value: 'removable', label: 'Removable', description: 'x removes it.', code: 'onRemove' },
      { value: 'toggle', label: 'Toggle', description: 'Checkbox; on and off.', code: 'onToggle' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus', 'disabled'] } },
  ],
  configurations: { title: 'Groups', items: [
    { label: 'Wrapping with Clear all', description: 'TagGroup adds Clear all from two tags.', props: {}, render: () => <div style={{ width: '22rem' }}><UI.TagGroup onClearAll={() => {}}>{['Carpenters', 'Laborers', 'Operators', 'Electricians'].map(t => <UI.Tag key={t} text={t} onRemove={() => {}} />)}</UI.TagGroup></div>, code: '<TagGroup onClearAll={clear}>{tags.map(t => <Tag text={t} onRemove={…} />)}</TagGroup>' },
    { label: 'Single line', description: 'Overflow collapses into "+N" with a tooltip.', props: {}, render: () => <div style={{ width: '16rem' }}><UI.TagGroup singleLine>{['Carpenters', 'Laborers', 'Operators', 'Electricians', 'Painters'].map(t => <UI.Tag key={t} text={t} size="sm" />)}</UI.TagGroup></div>, code: '<TagGroup singleLine>…</TagGroup>' },
  ] },
  playground: [{ kind: 'text', prop: 'text', label: 'Text' }, sel('kind', 'Kind', [{ value: 'removable', label: 'Removable' }, { value: 'toggle', label: 'Toggle' }, { value: 'static', label: 'Static' }]),
    sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]), { kind: 'text', prop: 'label', label: 'Label prefix' },
    sel('dot', 'Dot', [{ value: '', label: 'None' }, ...toneOpts]), { kind: 'toggle', prop: 'selected', label: 'Selected' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus', 'disabled'] }],
  usage: {
    anatomy: [['Leading', 'Avatar, dot or checkbox'], ['Label prefix', 'Grey, optional'], ['Text', '0.875rem medium'], ['Count', 'Optional'], ['Remove', 'x on removable tags']],
    when: ['Chosen people or items in a picker', 'Keywords', 'On/off filters with toggle tags'], whenNot: ['Statuses: use Badge', 'Filters with a picker: use FilterChip'],
    dos: ['Use one size per row', 'Use TagGroup singleLine in table cells'], donts: ["Don't colour tags to show status", "Don't use a tag as a button for an action"],
    accessibility: ['Remove buttons are named "Remove <text>"', 'Toggle tags are buttons with aria-pressed', '"+N" lists the hidden tags in its name and tooltip'],
  },
  conflicts: [{ item: 'Radius', figma: '0.375rem (square tags)', product: 'Full pill (v1)', kept: 'Figma (0.375rem), so tags read differently from pill badges' }],
};
export default tag;
