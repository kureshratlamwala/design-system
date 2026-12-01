import React from 'react';
import MuiLink from '@mui/material/Link';
import { cx } from '../../lib/utils';
import { Icon } from '../icon/Icon';

export interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'color'> {
  /** subtle for links inside dense data (a worker name in a table). */
  appearance?: 'default' | 'subtle';
  /** Opens a new tab and shows the external icon. */
  newWindow?: boolean;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

/** Link (MUI Link): navigation in text. For on-page actions use Button appearance="link". */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link({ appearance = 'default', newWindow, className, children, style, forceState, ...rest }, ref) {
  return (
    <MuiLink ref={ref} className={cx('lds-link', className)} data-lds-appearance={appearance} data-lds-state={forceState} target={newWindow ? '_blank' : undefined} rel={newWindow ? 'noopener noreferrer' : undefined}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--lds-space-050)', ...(appearance === 'subtle' ? { color: 'var(--lds-color-text)', fontWeight: 'var(--lds-font-weight-medium)' } : {}), ...style }} {...(rest as object)}>
      {children}{newWindow && <><Icon name="external-link" size={14} /><span className="lds-visually-hidden"> (opens in a new tab)</span></>}
    </MuiLink>
  );
});
