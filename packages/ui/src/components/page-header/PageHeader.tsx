import React from 'react';
import { cx } from '../../lib/utils';
import { Breadcrumbs, Crumb } from '../breadcrumbs/Breadcrumbs';
import { IconButton } from '../button/Button';

export interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumb?: Crumb[];
  /** Back button before the title (detail pages reached from a list). */
  onBack?: () => void;
  /** Badge beside the title (status). */
  status?: React.ReactNode;
  /** Page actions, top right. Primary last. */
  actions?: React.ReactNode;
  /** Tabs under the header row. */
  tabs?: React.ReactNode;
  /** large: 1.875rem title for top-level list and settings pages. medium: 1.5rem for detail and flow pages. */
  size?: 'medium' | 'large';
  /** Rule under the header (settings pages). */
  divider?: boolean;
}

/** Page header (custom; Figma "Page headers"): breadcrumb, title with status, description, actions and tabs. */
export function PageHeader({ title, description, breadcrumb, onBack, status, actions, tabs, size = 'medium', divider }: PageHeaderProps) {
  return (
    <header className={cx('lds-page-header', divider && 'is-divider')} data-lds-size={size}>
      {breadcrumb && <Breadcrumbs items={breadcrumb} />}
      <div className="lds-page-header__row">
        <div className="lds-page-header__titles">
          {onBack && <IconButton icon="arrow-left" label="Back" hierarchy="secondary-gray" size="sm" onClick={onBack} />}
          <div style={{ minWidth: 0 }}>
            <div className="lds-page-header__title-row"><h1 className="lds-page-header__title">{title}</h1>{status}</div>
            {description && <p className="lds-page-header__desc">{description}</p>}
          </div>
        </div>
        {actions && <div className="lds-page-header__actions">{actions}</div>}
      </div>
      {tabs}
    </header>
  );
}
