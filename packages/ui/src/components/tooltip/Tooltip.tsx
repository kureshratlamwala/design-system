import React from 'react';
import MuiTooltip from '@mui/material/Tooltip';

export interface TooltipProps {
  /** The tooltip text (or the supporting text when title is set). */
  content: React.ReactNode;
  /** Optional bold first line (Figma "Supporting text = True"). */
  title?: React.ReactNode;
  children: React.ReactElement;
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
  /** Show the pointer arrow (default on). */
  arrow?: boolean;
  /** Docs and tests only: keep it open. */
  open?: boolean;
}

/** Tooltip (MUI Tooltip): names icon buttons, explains terms, shows truncated text. Never interactive content. */
export function Tooltip({ content, title, children, placement = 'top', arrow = true, open }: TooltipProps) {
  if (content == null || content === '') return children;
  const body = title ? <><span className="lds-tt-title">{title}</span><span className="lds-tt-body">{content}</span></> : content;
  return <MuiTooltip title={body} placement={placement} arrow={arrow} open={open} describeChild>{children}</MuiTooltip>;
}
