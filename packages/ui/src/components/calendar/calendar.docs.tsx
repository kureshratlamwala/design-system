/** calendar: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, ONE, CalDemo } from '../../../../../apps/docs/src/demo/specialised';

const calendar: DocModel = {
  id: 'calendar', wide: true, name: 'Calendar (month)', level: 'organism', component: 'MonthCalendar', exports: ['MonthCalendar', 'CalendarEvent'], api: ['MonthCalendarProps', 'CalendarEvent'],
  description: 'A month grid with event bars: time-off requests, holidays, pay dates. Multi-day events repeat on each day; busy days collapse into "+N more".',
  mui: 'Custom (table)', defaults: { weekStartsOn: 0, busy: false, maxEvents: 3 },
  render: p => <CalDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ busy, ...r }) => ({ month: '2026-11', onMonthChange: '{setMonth}', events: '{events}', ...r, weekStartsOn: r.weekStartsOn ? 1 : undefined, maxEvents: undefined }),
  matrices: [{ id: 'load', title: 'Load', rows: { prop: 'busy', label: 'Load', options: [{ value: false, label: 'Typical', description: 'Holidays, pay dates, multi-day requests.' }, { value: true, label: 'Busy day', description: 'Over three events: "+N more".' }] }, cols: ONE }],
  configurations: { title: 'Week start', items: [{ label: 'Monday first', description: 'For crews that schedule Monday to Sunday. Sunday is the US payroll default.', props: { weekStartsOn: 1 } }] },
  playground: [sel('weekStartsOn', 'Week starts', [{ value: 0, label: 'Sunday' }, { value: 1, label: 'Monday' }]), { kind: 'toggle', prop: 'busy', label: 'Busy day' }, { kind: 'number', prop: 'maxEvents', label: 'Bars per day', min: 1, max: 5 }],
  usage: { anatomy: [['Header', 'Previous, month title, next, Today, actions'], ['Weekday row', '#f8fafc, 0.75rem/600'], ['Day cell', '6.75rem tall; today is a blue circle'], ['Event bar', '0.6875rem/600 on the tone fill with a 0.1875rem left bar']],
    when: ['Seeing time off, holidays and pay dates across a month'], whenNot: ['Picking a date: use DatePicker'], dos: ['Use tone for the event type and keep a legend nearby'], donts: ["Don't put more than three bars in a day"],
    accessibility: ['A table with a caption and weekday headers; each day has its full date as its name; clickable events are buttons'] },
};
export default calendar;
