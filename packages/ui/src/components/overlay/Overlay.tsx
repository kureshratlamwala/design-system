import React from 'react';
import Backdrop from '@mui/material/Backdrop';
import { cx } from '../../lib/utils';

export interface OverlayProps {
  open: boolean;
  /** Click on the scrim (usually closes what it sits under). */
  onClick?: () => void;
  /** Content centred on the scrim (a loader, a custom dialog). Modal and SidePanel draw their own Overlay. */
  children?: React.ReactNode;
  /** Covers its positioned parent instead of the page (a section, a card, the docs stage). */
  contained?: boolean;
}

/** Overlay (MUI Backdrop): the blanket scrim behind modals and side panels, #111927 at 30% (color.blanket). Also usable on its own (blocking loaders). */
export function Overlay({ open, onClick, children, contained }: OverlayProps) {
  if (contained) return open ? <div className={cx('lds-overlay', 'is-contained')} onClick={onClick} aria-hidden={children ? undefined : true}>{children}</div> : null;
  return <Backdrop open={open} onClick={onClick} className="lds-overlay">{children}</Backdrop>;
}
