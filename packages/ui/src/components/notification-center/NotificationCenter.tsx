import React, { useState } from 'react';
import Popover from '@mui/material/Popover';
import { IconButton } from '../button/Button';
import { Badge } from '../badge/Badge';
import { FeaturedIcon, type FeaturedTone } from '../featured-icon/FeaturedIcon';
import { ProgressBar } from '../progress/ProgressBar';
import { Icon, type IconName } from '../icon/Icon';
import { cx, useId } from '../../lib/utils';

export interface NotificationItemProps {
  icon: IconName;
  tone?: FeaturedTone;
  title: React.ReactNode;
  /** "2:19 PM", "11/19 4:19 PM". */
  time?: React.ReactNode;
  description?: React.ReactNode;
  /** One small action (Export, Open). */
  action?: React.ReactNode;
  unread?: boolean;
}
/** Notification item: icon tile, title and time, description, optional action. Unread items are tinted. */
export function NotificationItem({ icon, tone = 'neutral', title, time, description, action, unread }: NotificationItemProps) {
  return (
    <li className={cx('lds-notice', unread && 'is-unread')}>
      <FeaturedIcon icon={icon} tone={tone} variant="tile" />
      <div className="lds-notice__body">
        <div className="lds-notice__top"><span className="lds-notice__title">{unread && <span className="lds-visually-hidden">Unread: </span>}{title}</span>{time && <span className="lds-notice__time">{time}</span>}</div>
        {description && <div className="lds-notice__desc">{description}</div>}
        {action && <div className="lds-notice__action">{action}</div>}
      </div>
    </li>
  );
}

export interface TaskItemProps {
  title: React.ReactNode;
  /** "Queued · 0:00", "Packaging 182 files · 1:24". */
  stage?: React.ReactNode;
  status?: 'running' | 'failed' | 'done';
  /** 0–100; omit while the size is unknown. */
  progress?: number;
  /** Caveat under the bar ("Cannot be cancelled"). */
  note?: React.ReactNode;
  actions?: React.ReactNode;
}
const TASK: Record<NonNullable<TaskItemProps['status']>, { icon: IconName; tone: FeaturedTone; bar: 'primary' | 'error' | 'success' }> = {
  running: { icon: 'download-cloud-02', tone: 'brand', bar: 'primary' }, failed: { icon: 'alert-circle', tone: 'danger', bar: 'error' }, done: { icon: 'check-circle', tone: 'success', bar: 'success' },
};
/** Task item: a background job (export, import) with stage, progress and actions. */
export function TaskItem({ title, stage, status = 'running', progress, note, actions }: TaskItemProps) {
  const t = TASK[status];
  return (
    <li className="lds-notice lds-task" data-lds-status={status}>
      <FeaturedIcon icon={t.icon} tone={t.tone} variant="tile" />
      <div className="lds-notice__body">
        <div className="lds-notice__title">{title}</div>
        {stage && <div className="lds-notice__time">{stage}</div>}
        {status !== 'done' && <ProgressBar hideLabel value={status === 'failed' ? 100 : progress} tone={t.bar} label={typeof title === 'string' ? `${title} progress` : 'Progress'} />}
        {note && <div className="lds-task__note"><Icon name="lock-01" size={12} />{note}</div>}
        {actions && <div className="lds-notice__action">{actions}</div>}
      </div>
    </li>
  );
}

export interface NotificationSection {
  id: string;
  title: string;
  count?: number;
  /** Info line at the top of the section. */
  note?: React.ReactNode;
  defaultOpen?: boolean;
  /** NotificationItem / TaskItem elements. */
  children: React.ReactNode;
}
export interface NotificationCenterProps {
  open: boolean;
  onClose: () => void;
  /** The bell button. */
  anchorEl?: HTMLElement | null;
  title?: string;
  sections: NotificationSection[];
  /** Footer link ("See all activity"). */
  footer?: React.ReactNode;
  /** Docs only: render in place instead of in a popover. */
  inline?: boolean;
}

function Section({ s }: { s: NotificationSection }) {
  const [open, set] = useState(s.defaultOpen ?? true); const id = useId('ncs');
  return (
    <section className="lds-ncenter__section">
      <h3 className="lds-ncenter__shead">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => set(!open)}>
          <Icon name={open ? 'chevron-down' : 'chevron-right'} size={16} />{s.title}{s.count != null && <Badge size="sm" color="neutral">{s.count}</Badge>}
        </button>
      </h3>
      <div id={id} hidden={!open}>
        {s.note && <div className="lds-ncenter__note"><Icon name="info-circle" size={14} />{s.note}</div>}
        <ul className="lds-ncenter__list">{s.children}</ul>
      </div>
    </section>
  );
}

/** Notification center (MUI Popover): the bell's inbox. Collapsible sections for running tasks, things needing attention and notifications. */
export function NotificationCenter({ open, onClose, anchorEl, title = 'Notifications', sections, footer, inline }: NotificationCenterProps) {
  const id = useId('nc');
  const panel = (
    <div className="lds-ncenter" role="dialog" aria-labelledby={id}>
      <div className="lds-ncenter__head"><h2 id={id} className="lds-ncenter__title">{title}</h2><IconButton icon="x-close" label="Close notifications" hierarchy="tertiary-gray" size="xs" onClick={onClose} /></div>
      <div className="lds-ncenter__scroll">{sections.map(s => <Section key={s.id} s={s} />)}</div>
      {footer && <div className="lds-ncenter__foot">{footer}</div>}
    </div>
  );
  if (inline) return open ? <div className="lds-ncenter-paper">{panel}</div> : null;
  return (
    <Popover open={open} anchorEl={anchorEl} onClose={onClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      slotProps={{ paper: { className: 'lds-ncenter-paper' } }}>{panel}</Popover>
  );
}
