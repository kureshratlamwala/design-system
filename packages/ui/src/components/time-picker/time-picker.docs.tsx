/** time-picker: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import datePicker from '../date-picker/date-picker.docs';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, W, FIELD_SIZES, FIELD_MEASURE, PickerDemo, PICKER_STATES } from '../../../../../apps/docs/src/demo/fields';

const timePicker: DocModel = {
  ...datePicker, id: 'time-picker', name: 'Time picker', component: 'TimePicker', exports: ['TimePicker'], api: ['TimePickerProps'],
  description: 'Pick a time from one scrolling list at a fixed step (15 minutes by default). The field shows "9:00 AM", with a time zone if given.',
  mui: 'MUI X DesktopTimePicker (button field, single-column list)', figma: undefined,
  defaults: { label: 'Shift start', size: 'md' },
  render: p => { const { value: v, open, ...r } = p as { value?: string; open?: boolean }; return W(<PickerDemo key={`${v}-${open}`} kind="time" defaultValue={v || null} defaultOpen={!!open} {...P(r)} />); },
  toProps: ({ value, open: _o, ...r }) => ({ ...r, defaultValue: value || undefined }),
  matrices: [{ id: 'states', title: 'State × value', transpose: true, rows: { prop: 'value', label: 'Value', options: [
    { value: '', label: 'Placeholder', description: 'No time yet.', code: 'value={null}' }, { value: '09:00', label: 'Filled', description: '12-hour with AM/PM.', code: 'value="09:00"' }] }, cols: { kind: 'state', states: PICKER_STATES } }],
  sizes: { prop: 'size', options: FIELD_SIZES.slice(0, 2), measure: FIELD_MEASURE.slice(0, 2), fixed: { value: '09:00' } },
  configurations: { title: 'Options', items: [
    { label: 'Time zone', description: 'When people work across zones.', props: { value: '09:00', timeZoneLabel: 'PT' } },
    { label: '30-minute steps', description: 'Coarser lists for scheduling.', props: { value: '09:30', step: 30 } },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, sel('size', 'Size', FIELD_SIZES.slice(0, 2)), { kind: 'state', label: 'State', states: PICKER_STATES },
    sel('step', 'Step', [{ value: 15, label: '15 min' }, { value: 5, label: '5 min' }, { value: 30, label: '30 min' }, { value: 60, label: '60 min' }]), { kind: 'text', prop: 'timeZoneLabel', label: 'Time zone' }, { kind: 'toggle', prop: 'open', label: 'Open the list' }],
  usage: { ...datePicker.usage,
    anatomy: [['Trigger', 'Field box with the time and a clock icon'], ['List', 'One column at the chosen step; the chosen time filled']],
    when: ['Shift and schedule times'], whenNot: ['Durations: use a TextField with suffix "hrs"'],
    dos: ['Show the time zone when people work across zones'], donts: ["Don't use steps finer than the business needs"] },
  conflicts: [{ item: 'Figma', figma: 'No time picker in the library', product: 'Single-column list (v1)', kept: 'Product' }],
};
export default timePicker;
