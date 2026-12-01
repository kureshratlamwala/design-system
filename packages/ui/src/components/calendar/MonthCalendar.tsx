import React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { IconButton, Button } from '../button/Button';
import { cx } from '../../lib/utils';

export type CalendarTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'discovery';
export interface CalendarEvent {
  id?: string;
  /** First day, YYYY-MM-DD. */
  date: string;
  /** Last day for multi-day events (the bar repeats on each day). */
  end?: string;
  label: string;
  tone?: CalendarTone;
}
export interface MonthCalendarProps {
  /** Month to show, YYYY-MM. */
  month: string;
  onMonthChange?: (month: string) => void;
  events?: CalendarEvent[];
  /** Defaults to the real today. */
  today?: string;
  /** 0 Sunday (US payroll default) · 1 Monday. */
  weekStartsOn?: 0 | 1;
  onEventClick?: (event: CalendarEvent) => void;
  /** Bars per day before "+N more". */
  maxEvents?: number;
  /** Extra header actions (a filter, "Add holiday"). */
  actions?: React.ReactNode;
}

/** Month calendar (product, NEW): a 7-column month grid with event bars: time-off requests, holidays, pay dates. */
export function MonthCalendar({ month, onMonthChange, events = [], today, weekStartsOn = 0, onEventClick, maxEvents = 3, actions }: MonthCalendarProps) {
  const m = dayjs(`${month}-01`); const now = today ? dayjs(today) : dayjs();
  const lead = (m.day() - weekStartsOn + 7) % 7; const start = m.subtract(lead, 'day');
  const weeks = Math.ceil((lead + m.daysInMonth()) / 7);
  const days: Dayjs[] = Array.from({ length: weeks * 7 }, (_, i) => start.add(i, 'day'));
  const names = Array.from({ length: 7 }, (_, i) => start.add(i, 'day'));
  const on = (d: Dayjs) => events.filter(e => { const s = dayjs(e.date); const end = dayjs(e.end ?? e.date); return !d.isBefore(s, 'day') && !d.isAfter(end, 'day'); });
  const go = (n: number) => onMonthChange?.(m.add(n, 'month').format('YYYY-MM'));
  const title = m.format('MMMM YYYY');
  return (
    <div className="lds-cal">
      <div className="lds-cal__head">
        <IconButton icon="chevron-left" label="Previous month" hierarchy="secondary-gray" size="sm" onClick={() => go(-1)} disabled={!onMonthChange} />
        <h3 className="lds-cal__title" aria-live="polite">{title}</h3>
        <IconButton icon="chevron-right" label="Next month" hierarchy="secondary-gray" size="sm" onClick={() => go(1)} disabled={!onMonthChange} />
        {onMonthChange && !now.isSame(m, 'month') && <Button size="sm" hierarchy="secondary-gray" onClick={() => onMonthChange(now.format('YYYY-MM'))}>Today</Button>}
        {actions && <div className="lds-cal__actions">{actions}</div>}
      </div>
      <table className="lds-cal__grid">
        <caption className="lds-visually-hidden">{title}</caption>
        <thead><tr>{names.map(d => <th key={d.day()} scope="col"><abbr title={d.format('dddd')}>{d.format('ddd')}</abbr></th>)}</tr></thead>
        <tbody>
          {Array.from({ length: weeks }, (_, w) => (
            <tr key={w}>
              {days.slice(w * 7, w * 7 + 7).map(d => {
                const list = on(d); const shown = list.slice(0, maxEvents); const outside = !d.isSame(m, 'month'); const isToday = d.isSame(now, 'day');
                return (
                  <td key={d.format('YYYY-MM-DD')} className={cx('lds-cal__cell', outside && 'is-outside', isToday && 'is-today')}>
                    <time className="lds-cal__day" dateTime={d.format('YYYY-MM-DD')}><span aria-hidden>{d.date()}</span><span className="lds-visually-hidden">{d.format('dddd, MMMM D') + (isToday ? ' (today)' : '')}</span></time>
                    {list.length > 0 && (
                      <ul className="lds-cal__events">
                        {shown.map((e, i) => (
                          <li key={(e.id ?? e.label) + i}>
                            {onEventClick
                              ? <button type="button" className="lds-cal__event" data-lds-tone={e.tone ?? 'brand'} onClick={() => onEventClick(e)} title={e.label}>{e.label}</button>
                              : <span className="lds-cal__event" data-lds-tone={e.tone ?? 'brand'} title={e.label}>{e.label}</span>}
                          </li>
                        ))}
                        {list.length > shown.length && <li className="lds-cal__more">+{list.length - shown.length} more</li>}
                      </ul>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
