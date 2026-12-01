import React from 'react';
import { cx, rem } from '../../lib/utils';
import { ICON_DATA, ICON_CATEGORIES, FigmaIconName } from './icons.generated';
import './icon.css';

/**
 * Lumber icon set: the 1,195 icons from Figma LDS >1.0.0 (Icons page), 1.5rem grid, 0.125rem round strokes.
 * Names match Figma exactly (calendar, edit-01, trash-01, alert-triangle…).
 */

/** Short names used across the system, mapped to their Figma icon. Prefer the Figma name in new code. */
export const ICON_ALIASES = {
  'chevron-down': 'chevron-down', 'chevron-up': 'chevron-up', 'chevron-left': 'chevron-left', 'chevron-right': 'chevron-right',
  'chevrons-up-down': 'chevron-selector-vertical', check: 'check', x: 'x-close', plus: 'plus', minus: 'minus',
  search: 'search-lg', calendar: 'calendar', edit: 'edit-01', trash: 'trash-01', info: 'info-circle', 'help-circle': 'help-circle',
  'alert-circle': 'alert-circle', 'alert-triangle': 'alert-triangle', 'check-circle': 'check-circle', 'x-circle': 'x-circle',
  filter: 'filter-lines', download: 'download-01', upload: 'upload-01', 'upload-cloud': 'upload-cloud-01',
  'more-vertical': 'dots-vertical', 'more-horizontal': 'dots-horizontal', bell: 'bell-01', settings: 'settings-01',
  user: 'user-02', users: 'users-01', clock: 'clock', 'dollar-sign': 'currency-dollar', file: 'file-04', 'file-text': 'file-06',
  copy: 'copy-01', 'external-link': 'link-external-01', refresh: 'refresh-cw-01', eye: 'eye', 'arrow-up': 'arrow-up', 'arrow-down': 'arrow-down',
  'arrow-left': 'arrow-left', 'arrow-right': 'arrow-right', home: 'home-line', layers: 'layers-three-01', package: 'package', grid: 'grid-01',
  sliders: 'sliders-01', 'git-branch': 'git-branch-01', type: 'type-01', droplet: 'drop', box: 'cube-01', code: 'code-01',
  'bar-chart': 'bar-chart-01', 'trending-up': 'trend-up-01', 'trending-down': 'trend-down-01', printer: 'printer', 'zoom-in': 'zoom-in',
  'zoom-out': 'zoom-out', menu: 'menu-01', send: 'send-01', sparkles: 'stars-01', 'rotate-ccw': 'refresh-ccw-01', panel: 'layout-right',
  flag: 'flag-01', 'grip-vertical': 'dots-grid',
} as const;

export type IconAlias = keyof typeof ICON_ALIASES;
export type IconName = FigmaIconName | IconAlias;
export const iconNames = Object.keys(ICON_DATA) as FigmaIconName[];
export const iconCategory = (name: string) => ICON_CATEGORIES[name] || 'General';
/** Back-compat: name → resolved Figma name. */
export const iconPaths = ICON_DATA;

export function resolveIcon(name: IconName): string {
  return (ICON_ALIASES as Record<string, string>)[name] || name;
}

export interface IconProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'name'> {
  /** Figma icon name (e.g. "calendar", "edit-01") or a system alias (e.g. "edit", "trash"). */
  name: IconName;
  /** Rendered size in px. 16 inline, 20 in controls, 24 standalone. */
  size?: 16 | 20 | 24 | number;
  /** Accessible label. Omit for decorative icons (aria-hidden is applied). */
  label?: string;
}

function paths(data: string) {
  return data.split('|').map((seg, i) => {
    if (seg.startsWith('FN:') || seg.startsWith('FE:')) return <path key={i} d={seg.slice(3)} fill="currentColor" fillRule={seg[1] === 'E' ? 'evenodd' : 'nonzero'} stroke="none" />;
    if (seg.startsWith('S')) { const [head, d] = [seg.slice(1, seg.indexOf(':')), seg.slice(seg.indexOf(':') + 1)]; const [w, cap, join] = head.split(','); return <path key={i} d={d} strokeWidth={Number(w)} strokeLinecap={cap as 'round'} strokeLinejoin={join as 'round'} />; }
    return <path key={i} d={seg} />;
  });
}

/** Icon: a symbol from the Lumber icon set. Inherits the text colour. */
export function Icon({ name, size = 20, label, className, ...rest }: IconProps) {
  const data = ICON_DATA[resolveIcon(name)];
  return (
    <svg className={cx('lds-icon', className)} width={rem(size)} height={rem(size)} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" role={label ? 'img' : undefined}
      aria-label={label} aria-hidden={label ? undefined : true} focusable="false" {...rest}>
      {data ? paths(data) : null}
    </svg>
  );
}
