/** date-picker: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W, FIELD_SIZES, FIELD_MEASURE, PickerDemo, PICKER_STATES } from '../../../../../apps/docs/src/demo/fields';

const datePicker: DocModel = {
  id: 'date-picker', name: 'Date picker', level: 'molecule', component: 'DatePicker', exports: ['DatePicker'], api: ['DatePickerProps'],
  description: 'Pick one date from a calendar. The field shows it as "Oct 30, 2026" (or "Fri, Oct 30"). Picking a day closes the calendar.',
  mui: 'MUI X DesktopDatePicker (button field)', figma: { page: 'Date pickers', node: '1143:85678' },
  defaults: { label: 'Pay date', size: 'md' },
  render: p => { const { value: v, open, ...r } = p as { value?: string; open?: boolean }; return W(<PickerDemo key={`${v}-${open}`} kind="date" defaultValue={v || null} defaultOpen={!!open} {...P(r)} />); },
  toProps: ({ value, open: _o, ...r }) => ({ ...r, defaultValue: value || undefined }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'value', label: 'Value', options: [
    { value: '', label: 'Placeholder', description: 'No date yet.', code: 'value={null}' }, { value: '2026-10-30', label: 'Filled', description: 'Formatted with lib/format.', code: 'value="2026-10-30"' }] }, cols: { kind: 'state', states: PICKER_STATES } }],
  sizes: { prop: 'size', options: FIELD_SIZES, measure: FIELD_MEASURE.slice(0, 2), fixed: { value: '2026-10-30' } },
  configurations: { title: 'Options', items: [
    { label: 'With weekday', description: 'Schedules and pay dates where the day matters.', props: { value: '2026-10-30', weekday: true } },
    { label: 'Without year', description: 'When the page already shows the year.', props: { value: '2026-10-30', showYear: false } },
    { label: 'Limits', description: 'min and max grey out other dates.', props: { value: '2026-10-15', min: '2026-10-01', max: '2026-10-31' } },
    { label: 'Disabled dates', description: 'isDisabled blocks holidays or closed periods (weekends here).', props: { value: '2026-10-15' }, render: () => W(<UI.DatePicker label="Pay date" defaultValue="2026-10-15" isDisabled={d => [0, 6].includes(new Date(d + 'T12:00').getDay())} />), code: '<DatePicker isDisabled={iso => isWeekend(iso)} />' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, sel('size', 'Size', FIELD_SIZES), { kind: 'state', label: 'State', states: PICKER_STATES },
    { kind: 'toggle', prop: 'weekday', label: 'Weekday' }, { kind: 'toggle', prop: 'open', label: 'Open the calendar' }],
  usage: {
    anatomy: [['Trigger', 'Field box with the date and a calendar icon'], ['Calendar', 'One month; today outlined in blue; the chosen day filled'], ['Header', 'Month and year with previous and next']],
    when: ['A single date: pay date, effective date, hire date'],
    whenNot: ['A period: use DateRangePicker', 'Dates far in the past such as birthdays: a TextField with a date format is faster'],
    dos: ['Block dates that cannot be chosen instead of erroring after', 'Use the weekday when the day of the week matters'],
    donts: ["Don't make people type dates in a format they have to guess", "Don't hide the year when the date could be in another year"],
    accessibility: ['The trigger is a button with aria-haspopup="dialog"', 'Arrow keys move by day, Page Up/Down by month, Enter picks, Escape closes', 'Today and the selected day are announced'],
  },
  conflicts: [{ item: 'Footer', figma: 'Today button, date input, Cancel and Apply', product: 'Closes on pick, no footer', kept: 'Product' },
    { item: 'Day cell', figma: '2.5rem circle', product: '2.25rem, 0.5rem radius', kept: 'Product' }],
};
export default datePicker;
