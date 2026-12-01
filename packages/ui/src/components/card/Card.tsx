import React from 'react';
import { cx } from '../../lib/utils';

export interface CardProps {
  title?: React.ReactNode;
  /** Supporting line under the title. */
  subtitle?: React.ReactNode;
  /** Actions at the header's right edge. */
  actions?: React.ReactNode;
  /** Footer actions, right-aligned. */
  footer?: React.ReactNode;
  /** Body padding: none (edge-to-edge tables) · md 1rem · lg 1.5rem (default). */
  padding?: 'none' | 'md' | 'lg';
  /** Grey header band with a divider, for self-contained page sections (draft run, push history). */
  headerAppearance?: 'default' | 'tinted';
  /** The whole card is a button (opens detail). */
  onClick?: () => void;
  as?: 'section' | 'article' | 'div';
  children?: React.ReactNode;
  className?: string;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

/** Card (custom; product card): a white surface that groups related content, with an optional header, actions and footer. */
export function Card({ title, subtitle, actions, footer, padding = 'lg', headerAppearance = 'default', onClick, as = 'section', children, className, forceState }: CardProps) {
  const head = (title || actions) && <div className={cx('lds-card__head', headerAppearance === 'tinted' && 'is-tinted')}>
    <div className="lds-card__titles">{title && <h3 className="lds-card__title">{title}</h3>}{subtitle && <p className="lds-card__subtitle">{subtitle}</p>}</div>
    {actions && <div className="lds-card__actions">{actions}</div>}
  </div>;
  const inner = <>{head}{children != null && <div className="lds-card__body" data-lds-padding={padding}>{children}</div>}{footer && <div className="lds-card__foot">{footer}</div>}</>;
  if (onClick) return <button type="button" className={cx('lds-card', 'is-interactive', className)} data-lds-state={forceState} onClick={onClick}>{inner}</button>;
  const Tag = as; return <Tag className={cx('lds-card', className)}>{inner}</Tag>;
}
