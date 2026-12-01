import React, { useId } from 'react';
import Drawer from '@mui/material/Drawer';
import { cx } from '../../lib/utils';
import { IconButton } from '../button/Button';
import { Overlay } from '../overlay/Overlay';

export interface SidePanelProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  /** Small line above the title: what the record is ("Employee Details", "Filing · Kentucky", "Sent from the worker app on Oct 27"). */
  eyebrow?: React.ReactNode;
  /** Line under the title (employee meta, pay period). */
  subtitle?: React.ReactNode;
  /**
   * Share of the screen: sm 25% (summary, history, filters) · md 50% (employee and record detail) · lg 75% (editing: earnings,
   * timesheets in payroll V3). Minimums keep sm and md usable on small screens.
   */
  size?: 'sm' | 'md' | 'lg';
  /** Before the title: the employee's Avatar on record panels. */
  leading?: React.ReactNode;
  /** The blanket scrim behind the panel (default on). Off when people keep working in the page beside the panel. */
  overlay?: boolean;
  /** sunken: grey body that holds white cards (multi-section detail). */
  bodyBackground?: 'surface' | 'sunken';
  /** none: the body has no padding, for split layouts (the filters panel's category rail and options). */
  bodyPadding?: 'default' | 'none';
  /** Next to the close button: RecordPager, StatusMenuButton, a ⋮ menu. */
  headerActions?: React.ReactNode;
  /** Tabs directly under the header. */
  tabs?: React.ReactNode;
  /** Actions pinned to the bottom, right-aligned. */
  footer?: React.ReactNode;
  children?: React.ReactNode;
  /** Docs only: render inside its container. */
  inline?: boolean;
}

/** Side panel (MUI Drawer, right): detail for a record without leaving the list. Focus moves in and returns on close. */
export function SidePanel({ open, onClose, title, eyebrow, subtitle, size = 'md', leading, overlay = true, bodyBackground = 'surface', bodyPadding = 'default', headerActions, tabs, footer, children, inline }: SidePanelProps) {
  const id = useId();
  const panel = (
    <Drawer anchor="right" open={open} onClose={onClose} variant={inline ? 'persistent' : 'temporary'} aria-labelledby={`${id}-t`} hideBackdrop={!overlay}
      slotProps={{ paper: { 'data-lds-size': size, role: 'dialog', 'aria-labelledby': `${id}-t`, style: inline ? { position: 'absolute', top: 0, right: 0, bottom: 0, height: 'auto' } : undefined } as object }}>
      <div className="lds-panel__head">
        {leading && <div className="lds-panel__leading">{leading}</div>}
        <div className="lds-panel__titles">{eyebrow && <div className="lds-panel__eyebrow">{eyebrow}</div>}<h2 className="lds-panel__title" id={`${id}-t`}>{title}</h2>{subtitle && <div className="lds-panel__subtitle">{subtitle}</div>}</div>
        <div className="lds-panel__head-actions">{headerActions}<IconButton icon="x" label="Close" hierarchy="tertiary-gray" size="sm" onClick={onClose} /></div>
      </div>
      {tabs && <div className="lds-panel__tabs">{tabs}</div>}
      <div className={cx('lds-panel__body', bodyBackground === 'sunken' && 'is-sunken', bodyPadding === 'none' && 'is-flush')}>{children}</div>
      {footer && <div className="lds-panel__foot">{footer}</div>}
    </Drawer>
  );
  // Inline (docs): sizes are shares of the demo stage, and the scrim covers the stage.
  return inline ? <div className="lds-inline-stage is-fill"><Overlay contained open={open && overlay} onClick={onClose} />{panel}</div> : panel;
}

export interface PanelSectionProps {
  title?: React.ReactNode;
  /** Supporting line under the title. */
  description?: React.ReactNode;
  /** At the header's right edge: a small button or link ("Add earning", "View payout history"). */
  actions?: React.ReactNode;
  /**
   * card: a white card on the sunken body (request details, configuration, assignments). Title over a divider.
   * plain: a heading over its content on a white body (holiday detail, record summaries).
   */
  appearance?: 'card' | 'plain';
  children?: React.ReactNode;
}

/** Panel section (product .pcard): one titled group inside a SidePanel body. Stack them; the body spaces them. */
export function PanelSection({ title, description, actions, appearance = 'card', children }: PanelSectionProps) {
  const id = useId();
  return (
    <section className="lds-psection" data-lds-appearance={appearance} aria-labelledby={title ? `${id}-t` : undefined}>
      {(title || actions) && <div className="lds-psection__head">
        <div className="lds-psection__titles">{title && <h3 className="lds-psection__title" id={`${id}-t`}>{title}</h3>}{description && <p className="lds-psection__desc">{description}</p>}</div>
        {actions && <div className="lds-psection__actions">{actions}</div>}
      </div>}
      {children}
    </section>
  );
}
