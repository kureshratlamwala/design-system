import React, { useState } from 'react';
import MuiPopover from '@mui/material/Popover';
import { IconButton } from '../button/Button';
import { useId } from '../../lib/utils';

export interface PopoverTriggerProps { onClick: (e: React.MouseEvent<HTMLElement>) => void; 'aria-haspopup': 'dialog'; 'aria-expanded': boolean; 'aria-controls'?: string }
export interface PopoverProps {
  /** The element that opens it (a Button, IconButton or Link), given its props. */
  trigger: (props: PopoverTriggerProps) => React.ReactElement;
  /** Heading (also the dialog's name). */
  title?: string;
  children: React.ReactNode;
  /** Actions at the bottom (Cancel / Apply). */
  footer?: (close: () => void) => React.ReactNode;
  /** Width in rem (default 20). */
  width?: number;
  align?: 'start' | 'end';
  /** Accessible name when there is no title. */
  label?: string;
}

/** Popover (MUI Popover): small non-modal content next to its trigger (details, help, a short form). For actions use DropdownMenu; for blocking tasks use Modal. */
export function Popover({ trigger, title, children, footer, width = 20, align = 'start', label }: PopoverProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null); const id = useId('pop'); const open = Boolean(anchor); const close = () => setAnchor(null);
  return <>
    {trigger({ onClick: e => setAnchor(open ? null : e.currentTarget), 'aria-haspopup': 'dialog', 'aria-expanded': open, 'aria-controls': open ? id : undefined })}
    <MuiPopover id={id} open={open} anchorEl={anchor} onClose={close} anchorOrigin={{ vertical: 'bottom', horizontal: align === 'end' ? 'right' : 'left' }} transformOrigin={{ vertical: 'top', horizontal: align === 'end' ? 'right' : 'left' }}
      slotProps={{ paper: { className: 'lds-popover', style: { width: `${width}rem` }, role: 'dialog', 'aria-labelledby': title ? `${id}-t` : undefined, 'aria-label': title ? undefined : label } as object }}>
      {title && <div className="lds-popover__head"><h3 className="lds-popover__title" id={`${id}-t`}>{title}</h3><IconButton icon="x" label="Close" hierarchy="tertiary-gray" size="xs" onClick={close} /></div>}
      <div className="lds-popover__body">{children}</div>
      {footer && <div className="lds-popover__foot">{footer(close)}</div>}
    </MuiPopover>
  </>;
}
