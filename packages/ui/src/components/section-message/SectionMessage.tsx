import React from 'react';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import { FeaturedIcon, FeaturedTone } from '../featured-icon/FeaturedIcon';
import { IconButton } from '../button/Button';
import type { IconName } from '../icon/Icon';

export type MessageAppearance = 'information' | 'success' | 'warning' | 'error' | 'discovery' | 'neutral';
export const MESSAGE_ICON: Record<MessageAppearance, IconName> = { information: 'info', success: 'check-circle', warning: 'alert-triangle', error: 'alert-circle', discovery: 'stars-01' as IconName, neutral: 'info' };
/** MUI severity per appearance (MUI defaults to success, which would colour every message green). */
const SEVERITY = { information: 'info', success: 'success', warning: 'warning', error: 'error', discovery: 'info', neutral: 'info' } as const;
const TONE: Record<MessageAppearance, FeaturedTone> = { information: 'information', success: 'success', warning: 'warning', error: 'danger', discovery: 'brand', neutral: 'neutral' };

export interface SectionMessageProps {
  appearance?: MessageAppearance;
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** Links or small buttons under the message (Figma: Dismiss · View changes). */
  actions?: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
}

/**
 * Section message (MUI Alert; Figma "Alerts"): a tinted message about one section of a page. Errors are announced at once
 * (role="alert"); the others politely (role="status").
 */
export function SectionMessage({ appearance = 'information', title, children, actions, onDismiss, className }: SectionMessageProps) {
  return (
    <Alert severity={SEVERITY[appearance]} role={appearance === 'error' ? 'alert' : 'status'} data-lds-appearance={appearance} className={className} icon={<FeaturedIcon icon={MESSAGE_ICON[appearance]} tone={TONE[appearance]} />}
      action={onDismiss ? <IconButton icon="x" label="Dismiss" size="xs" hierarchy="tertiary-gray" onClick={onDismiss} /> : undefined}>
      {title && <AlertTitle>{title}</AlertTitle>}
      {children}
      {actions && <div style={{ display: 'flex', gap: 'var(--lds-space-150)', marginTop: 'var(--lds-space-150)', fontWeight: 'var(--lds-font-weight-semibold)' }}>{actions}</div>}
    </Alert>
  );
}
