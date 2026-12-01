/** date-range-picker: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import datePicker from './date-picker.docs';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W, FIELD_SIZES, FIELD_MEASURE, PickerDemo, PICKER_STATES } from '../../../../../apps/docs/src/demo/fields';

const dateRange: DocModel = {
  ...datePicker, id: 'date-range-picker', name: 'Date range picker', component: 'DateRangePicker', exports: ['DateRangePicker', 'RANGE_PRESETS'], api: ['DateRangePickerProps'],
  description: 'Pick a start and end date: pay periods and report ranges. Two months side by side, with optional presets. The field shows "Oct 1 – Oct 15, 2026".',
  mui: 'MUI X Pro DesktopDateRangePicker (button field)', figma: { page: 'Date pickers', node: '1143:85678', note: 'Range with presets' },
  defaults: { label: 'Pay period', size: 'md' },
  render: p => { const { value: v, open, ...r } = p as { value?: string; open?: boolean }; return W(<PickerDemo key={`${v}-${open}`} kind="range" defaultValue={v ? ['2026-10-01', '2026-10-15'] : [null, null]} defaultOpen={!!open} {...P(r)} />, 18.75); },
  toProps: ({ value, open: _o, ...r }) => ({ ...r, defaultValue: value ? ['2026-10-01', '2026-10-15'] : undefined }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'value', label: 'Value', options: [
    { value: '', label: 'Placeholder', description: 'No range yet.', code: 'value={[null, null]}' }, { value: 'set', label: 'Filled', description: 'En dash, year once.', code: 'value={["2026-10-01", "2026-10-15"]}' }] }, cols: { kind: 'state', states: PICKER_STATES } }],
  sizes: { prop: 'size', options: FIELD_SIZES, measure: FIELD_MEASURE.slice(0, 2), fixed: { value: 'set' } },
  configurations: { title: 'Options', items: [
    { label: 'Two months', description: 'Default (Figma). Reports and pay periods.', props: { value: 'set' } },
    { label: 'One month', description: 'Narrow side panels.', props: { value: 'set', calendars: 1 } },
    { label: 'Presets', description: 'Today, Yesterday, This week… beside the calendars (Figma).', props: { value: 'set', presets: true } },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, sel('size', 'Size', FIELD_SIZES), { kind: 'state', label: 'State', states: PICKER_STATES },
    sel('calendars', 'Months', [{ value: 2, label: '2' }, { value: 1, label: '1' }]), { kind: 'toggle', prop: 'presets', label: 'Presets' }, { kind: 'toggle', prop: 'open', label: 'Open the calendar' }],
  usage: { ...datePicker.usage,
    anatomy: [['Trigger', 'Field box with the range and a calendar icon'], ['Presets', 'Optional list on the left'], ['Calendars', 'Two months; the range is tinted between the filled ends']],
    when: ['Pay periods, report ranges, time-off spans'], whenNot: ['A single date: use DatePicker'],
    dos: ['Offer presets on reports', 'Use one month inside narrow panels'], donts: ["Don't use two DatePickers for a range", "Don't repeat the year on both ends"] },
  conflicts: [{ item: 'Footer', figma: 'Start/end inputs, Cancel and Apply', product: 'Closes when the end date is picked', kept: 'Product' }],
};
export default dateRange;
