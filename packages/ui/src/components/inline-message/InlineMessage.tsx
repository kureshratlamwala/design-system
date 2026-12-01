import React, { useId, useState } from 'react';
import Popover from '@mui/material/Popover';
import { Icon } from '../icon/Icon';
import { MESSAGE_ICON } from '../section-message/SectionMessage';

export interface InlineMessageProps {
  appearance?: 'information' | 'warning' | 'error' | 'success';
  /** Short text beside the icon ("2 warnings"). Omit for the icon only. */
  title?: string;
  /** Detail shown in a popup on click. */
  children: React.ReactNode;
  placement?: 'bottom-start' | 'bottom-end';
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}
/** Inline message (custom + MUI Popover): an icon, with optional short text, that opens the detail. Inside table cells and next to fields. */
export function InlineMessage({ appearance = 'information', title, children, placement = 'bottom-start', forceState }: InlineMessageProps) {
  const [a, setA] = useState<HTMLElement | null>(null); const id = useId();
  return <>
    <button type="button" className="lds-inline-msg" data-lds-appearance={appearance} data-lds-state={forceState} aria-expanded={!!a} aria-controls={a ? id : undefined}
      aria-label={title ? undefined : `${appearance === 'error' ? 'Error' : appearance[0].toUpperCase() + appearance.slice(1)}: show details`} onClick={e => setA(a ? null : e.currentTarget)}>
      <Icon name={MESSAGE_ICON[appearance]} size={16} />{title && <span>{title}</span>}
    </button>
    <Popover id={id} open={!!a} anchorEl={a} onClose={() => setA(null)} anchorOrigin={{ vertical: 'bottom', horizontal: placement === 'bottom-end' ? 'right' : 'left' }} transformOrigin={{ vertical: 'top', horizontal: placement === 'bottom-end' ? 'right' : 'left' }}>
      <div className="lds-inline-msg__pop" role="dialog" aria-label={title || appearance}>{children}</div>
    </Popover>
  </>;
}
