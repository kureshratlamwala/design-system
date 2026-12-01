import React from 'react';
import MuiAvatar from '@mui/material/Avatar';
import MuiAvatarGroup from '@mui/material/AvatarGroup';
import { Icon } from '../icon/Icon';

/** Figma LDS: xs 24 · sm 32 · md 40 · lg 48 · xl 56 · 2xl 64. */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export interface AvatarProps {
  /** The person's name: initials and the accessible label. Omit for the placeholder. */
  name?: string;
  src?: string;
  size?: AvatarSize;
  /** Status dot at the bottom right. */
  status?: 'online' | 'away' | 'busy' | 'offline';
  className?: string;
}

export function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]!.toUpperCase()).join('');
}
const ICON: Record<AvatarSize, number> = { xs: 14, sm: 16, md: 20, lg: 24, xl: 28, '2xl': 32 };

/** Avatar (MUI Avatar): photo, initials on the brand tint, or a placeholder icon, with an optional status dot. */
export function Avatar({ name, src, size = 'md', status, className }: AvatarProps) {
  const placeholder = !src && !name;
  return (
    <MuiAvatar src={src} alt={name} title={name} data-lds-size={size} data-lds-placeholder={placeholder ? 'true' : undefined} className={className}
      aria-label={src ? undefined : name || 'User'} role={src ? undefined : 'img'}>
      {src ? null : placeholder ? <Icon name="user" size={ICON[size]} /> : initials(name!)}
      {status && <span className="lds-avatar-status" data-status={status} role="img" aria-label={status} />}
    </MuiAvatar>
  );
}

export interface AvatarGroupProps {
  /** People in the group, in display order. */
  names: string[];
  /** Avatars shown before the +N overflow. */
  max?: number;
  size?: AvatarSize;
}

/** Overlapping avatars with a +N overflow (MUI AvatarGroup). */
export function AvatarGroup({ names, max = 4, size = 'sm' }: AvatarGroupProps) {
  return (
    <MuiAvatarGroup max={max + 1} style={{ '--AvatarGroup-spacing': 'calc(var(--lds-space-100) * -1)' } as React.CSSProperties} slotProps={{ surplus: { 'data-lds-size': size, title: names.slice(max).join(', ') } as object }}
      sx={{ justifyContent: 'flex-end', '& .MuiAvatar-root': { marginLeft: 'calc(var(--lds-space-100) * -1)' } }}>
      {names.map(n => <Avatar key={n} name={n} size={size} />)}
    </MuiAvatarGroup>
  );
}
