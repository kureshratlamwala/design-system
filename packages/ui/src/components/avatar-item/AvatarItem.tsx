import React from 'react';
import { Avatar } from '../avatar/Avatar';

export interface AvatarItemProps {
  /** A person's name. */
  primaryText: string;
  /** Second line: trade, union, employee ID, email. */
  secondaryText?: string;
  /** sm: 1.5rem avatar for dense tables · md: 2rem (default). */
  size?: 'sm' | 'md';
  /** Hide the avatar in dense tables. */
  avatar?: boolean;
  src?: string;
  /** The name becomes a link-style button (opens the side panel). */
  onClick?: () => void;
  /** After the name: a status icon or flag. Status icons always follow the text they flag. */
  after?: React.ReactNode;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}
/** Avatar item (custom): a person in a table cell, list or header: avatar, name and a second line. */
export function AvatarItem({ primaryText, secondaryText, size = 'md', avatar = true, src, onClick, after, forceState }: AvatarItemProps) {
  return (
    <span className="lds-avatar-item" data-lds-size={size}>
      {avatar && <Avatar name={primaryText} src={src} size={size === 'sm' ? 'xs' : 'sm'} />}
      <span className="lds-avatar-item__text">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--lds-space-050)', minWidth: 0 }}>
          {onClick ? <button type="button" className="lds-avatar-item__primary" data-lds-state={forceState} onClick={onClick}>{primaryText}</button> : <span className="lds-avatar-item__primary">{primaryText}</span>}
          {after}
        </span>
        {secondaryText && <span className="lds-avatar-item__secondary">{secondaryText}</span>}
      </span>
    </span>
  );
}
