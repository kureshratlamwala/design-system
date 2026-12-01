/** date-time-picker: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, ONE, W } from '../../../../../apps/docs/src/demo/gaps';

const dateTimePickers: DocModel = {
  id: 'date-time-picker', name: 'Date-time and time range pickers', level: 'molecule', component: 'DateTimePicker', exports: ['DateTimePicker', 'TimeRangePicker', 'DateTimeRangePicker'], api: ['DateTimePickerProps', 'TimeRangePickerProps', 'DateTimeRangePickerProps'],
  description: 'One moment (submission deadline), a time range (shift hours) or a date-time range (blackout window). Same trigger field as DatePicker.',
  mui: 'MUI X DesktopDateTimePicker · Pro DesktopTimeRangePicker, DesktopDateTimeRangePicker', defaults: { kind: 'datetime' },
  render: p => { const k = String(p.kind); return W('22rem', k === 'time' ? <UI.TimeRangePicker label="Shift hours" defaultValue={['07:00', '15:30']} timeZoneLabel="PT" />
    : k === 'range' ? <UI.DateTimeRangePicker label="Blackout window" defaultValue={['2026-12-24T18:00', '2026-12-26T06:00']} />
    : <UI.DateTimePicker label="Submission deadline" defaultValue="2026-10-14T17:00" timeZoneLabel="PT" />); },
  toProps: ({ kind }) => (kind === 'time' ? { label: 'Shift hours', value: '{["07:00", "15:30"]}', onChange: '{setShift}' } : kind === 'range' ? { label: 'Blackout window', value: '{window}', onChange: '{setWindow}' } : { label: 'Submission deadline', value: '"2026-10-14T17:00"', onChange: '{setDeadline}' }),
  matrices: [{ id: 'kind', title: 'Kinds', rows: { prop: 'kind', label: 'Kind', options: [
    { value: 'datetime', label: 'Date and time', description: 'DateTimePicker.', code: '<DateTimePicker />' }, { value: 'time', label: 'Time range', description: 'TimeRangePicker (Pro).', code: '<TimeRangePicker />' }, { value: 'range', label: 'Date-time range', description: 'DateTimeRangePicker (Pro).', code: '<DateTimeRangePicker />' }] }, cols: ONE }],
  playground: [sel('kind', 'Kind', [{ value: 'datetime', label: 'Date and time' }, { value: 'time', label: 'Time range' }, { value: 'range', label: 'Date-time range' }])],
  usage: { anatomy: [['Trigger', 'Field box with the formatted value'], ['Popup', 'Calendar and time lists']], when: ['A moment or window that needs both date and time'], whenNot: ['Dates only: use DatePicker or DateRangePicker'], dos: ['Show the time zone label'], donts: ["Don't ask for seconds"], accessibility: ['The trigger opens a dialog; calendars and lists are keyboard operable'] },
};
export default dateTimePickers;
