import React from 'react';
import { Icon, IconName } from '../icon/Icon';
import './featured-icon.css';

export type FeaturedTone = 'information' | 'success' | 'warning' | 'danger' | 'neutral' | 'brand';
export interface FeaturedIconProps {
  icon: IconName;
  tone?: FeaturedTone;
  /**
   * ring: the 1.25rem glyph with two faint concentric rings (alerts, toasts, banners; Figma V2 alert).
   * tile: a 2.75rem tinted circle with a halo (modal headers, empty states).
   */
  variant?: 'ring' | 'tile';
}

/** Featured icon: the emphasised status icon used by alerts, toasts, banners, modal headers and empty states. */
export function FeaturedIcon({ icon, tone = 'information', variant = 'ring' }: FeaturedIconProps) {
  return <span className={`lds-ficon lds-ficon--${variant}`} data-tone={tone} aria-hidden><Icon name={icon} size={20} /></span>;
}
