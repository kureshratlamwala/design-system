import React from 'react';
import { Icon } from '../icon/Icon';
import { IconButton } from '../button/Button';

export interface SubNavigationProps {
  /** Back link on the left ("‹ Validation"). Below 92.5rem it collapses to an icon button. */
  back?: { label: string; onClick: () => void };
  /** Centre: usually a Stepper (Draft → Submitted → Paid) or a status. */
  center?: React.ReactNode;
  /** Right: page actions (2.5rem buttons), primary last. */
  actions?: React.ReactNode;
  /** Two lines before the actions ("Pay date Oct 30" over "Weekly field crew"). */
  meta?: { title: string; subtitle?: string };
  /** lg 4rem (payroll run pages, default) · md 3.5rem (lifecycle flows). */
  size?: 'md' | 'lg';
  /** Distance from the top when sticky (under the top bar): CSS length. */
  stickyTop?: string;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

/** Sub-navigation (product "run bar"): the grey sticky bar on run and lifecycle pages: back link, centred progress, actions. */
export function SubNavigation({ back, center, actions, meta, size = 'lg', stickyTop, forceState }: SubNavigationProps) {
  return (
    <div className="lds-subnav" data-lds-size={size} role="region" aria-label="Page progress" style={stickyTop ? ({ '--subnav-top': stickyTop } as React.CSSProperties) : undefined}>
      <div className="lds-subnav__inner">
        <div className="lds-subnav__start">{back && <>
          <button type="button" className="lds-subnav__back" data-lds-state={forceState} onClick={back.onClick}><Icon name="chevron-left" size={16} />{back.label}</button>
          <span className="lds-subnav__back-icon"><IconButton icon="chevron-left" label={`Back to ${back.label}`} hierarchy="secondary-gray" onClick={back.onClick} /></span>
        </>}</div>
        <div className="lds-subnav__center">{center}</div>
        <div className="lds-subnav__end">{meta && <span className="lds-subnav__meta"><b>{meta.title}</b>{meta.subtitle && <span>{meta.subtitle}</span>}</span>}{actions}</div>
      </div>
    </div>
  );
}
