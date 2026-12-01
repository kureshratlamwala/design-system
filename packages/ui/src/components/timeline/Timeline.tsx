import React from 'react';
import { cx } from '../../lib/utils';

export type TimelineTone = 'success' | 'warning' | 'danger' | 'neutral' | 'brand';
export interface TimelineItem {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Timestamp ("Today, 1:52 PM PT"). */
  time?: React.ReactNode;
  tone?: TimelineTone;
  /** The latest or in-progress entry: a larger dot with a tone ring. */
  current?: boolean;
  /** Above the title on the rail (a StatusBadge). */
  status?: React.ReactNode;
  /** Extra content under the entry on the rail (links, a card). */
  children?: React.ReactNode;
}
export interface TimelineProps {
  items: TimelineItem[];
  /** rail: dots on a vertical line (push history, audit trail). list: rows in a box with a dot and the time on the right (payout history). */
  variant?: 'rail' | 'list';
  /** Accessible name for the list. */
  label?: string;
}

/** Timeline (product, NEW): an ordered history of events, newest first. */
export function Timeline({ items, variant = 'rail', label = 'History' }: TimelineProps) {
  return (
    <ol className="lds-timeline" data-lds-variant={variant} aria-label={label}>
      {items.map((it, i) => (
        <li key={it.id ?? i} className={cx('lds-timeline__item', it.current && 'is-current')} data-lds-tone={it.tone ?? 'neutral'}>
          <span className="lds-timeline__marker" aria-hidden><span className="lds-timeline__dot" /></span>
          {variant === 'list' ? (
            <>
              <span className="lds-timeline__title">{it.title}{it.current && <span className="lds-visually-hidden"> (current)</span>}</span>
              {it.time && <span className="lds-timeline__time">{it.time}</span>}
            </>
          ) : (
            <div className="lds-timeline__body">
              {it.status && <div className="lds-timeline__status">{it.status}</div>}
              <div className="lds-timeline__title">{it.title}{it.current && <span className="lds-visually-hidden"> (current)</span>}</div>
              {it.description && <div className="lds-timeline__desc">{it.description}</div>}
              {it.time && <div className="lds-timeline__time">{it.time}</div>}
              {it.children && <div className="lds-timeline__extra">{it.children}</div>}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
