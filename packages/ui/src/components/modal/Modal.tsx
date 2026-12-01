import React, { useId } from 'react';
import { Overlay } from '../overlay/Overlay';
import Dialog from '@mui/material/Dialog';
import { cx } from '../../lib/utils';
import { IconButton } from '../button/Button';
import { FeaturedIcon } from '../featured-icon/FeaturedIcon';
import type { IconName } from '../icon/Icon';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** sm 30rem (confirmations) · md 37.5rem (forms) · lg 50rem (review tables) · xl 60rem (pickers, wide review). */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Footer actions, right-aligned, primary last. */
  footer?: React.ReactNode;
  /** Something on the left of the footer (a checkbox, "Step 2 of 3"). */
  footerStart?: React.ReactNode;
  /** Header icon for confirmations. */
  icon?: IconName;
  tone?: 'default' | 'destructive' | 'warning';
  /** false: clicking the scrim or pressing Escape does not close (long forms with unsaved input). */
  dismissible?: boolean;
  children?: React.ReactNode;
  /** The blanket scrim behind the modal (default on). Off for non-blocking dialogs that leave the page visible and usable around them. */
  overlay?: boolean;
  /** Docs only: render inside its container instead of over the page. */
  inline?: boolean;
}

/** Modal (MUI Dialog): a focused task over the page: confirmations, short forms, review steps. Traps focus and returns it on close. */
export function Modal({ open, onClose, title, description, size = 'md', footer, footerStart, icon, tone = 'default', dismissible = true, overlay = true, children, inline }: ModalProps) {
  const id = useId();
  const dialog = (
    <Dialog open={open} onClose={(_, reason) => { if (dismissible || reason !== 'backdropClick') if (dismissible || reason !== 'escapeKeyDown') onClose(); }}
      aria-labelledby={`${id}-t`} aria-describedby={description ? `${id}-d` : undefined} disablePortal={inline} hideBackdrop={inline || !overlay} disableScrollLock={inline} disableEnforceFocus={inline}
      sx={inline ? { position: 'relative', '& .MuiDialog-container': { height: 'auto' } } : undefined}
      slotProps={{ paper: { 'data-lds-size': size, role: tone === 'destructive' ? 'alertdialog' : 'dialog' } as object }}>
      <div className="lds-modal__head">
        {icon && <FeaturedIcon icon={icon} tone={tone === 'destructive' ? 'danger' : tone === 'warning' ? 'warning' : 'brand'} variant="tile" />}
        <div className="lds-modal__titles"><h2 className="lds-modal__title" id={`${id}-t`}>{title}</h2>{description && <p className="lds-modal__desc" id={`${id}-d`}>{description}</p>}</div>
        <span className="lds-modal__close"><IconButton icon="x" label="Close" hierarchy="tertiary-gray" size="sm" onClick={onClose} /></span>
      </div>
      {children != null && <div className="lds-modal__body">{children}</div>}
      {(footer || footerStart) && <div className={cx('lds-modal__foot', footerStart != null && 'is-split')}>{footerStart}<span style={{ display: 'flex', gap: 'var(--lds-space-150)' }}>{footer}</span></div>}
    </Dialog>
  );
  // Inline (docs): the scrim covers the demo stage instead of the page.
  return inline ? <div className="lds-inline-stage">{<Overlay contained open={open && overlay} onClick={dismissible ? onClose : undefined} />}{dialog}</div> : dialog;
}
