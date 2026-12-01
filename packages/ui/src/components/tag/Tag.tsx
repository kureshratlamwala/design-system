import React, { Children, useLayoutEffect, useRef, useState } from 'react';
import { cx } from '../../lib/utils';
import { Icon } from '../icon/Icon';
import { Avatar } from '../avatar/Avatar';
import { Tooltip } from '../tooltip/Tooltip';
import type { StatusTone } from '../status-dot/StatusDot';

export interface TagProps {
  /** Tag text: an applied value, a selected option, a keyword. */
  text: string;
  /** Name shown before the value in grey ("Pay group: Weekly"). */
  label?: string;
  /** sm 24 · md 28 (default) · lg 32 (Figma Tags sizes). */
  size?: 'sm' | 'md' | 'lg';
  /** Shows an x that removes the tag. */
  onRemove?: () => void;
  /** Selected look (blue tint). With onToggle the tag is a toggle button with a checkbox. */
  selected?: boolean;
  /** Makes the tag a toggle (Figma "checkbox" tag): filters people switch on and off. */
  onToggle?: (selected: boolean) => void;
  /** Figma "Avatar" tag: a person. */
  avatar?: { name: string; src?: string };
  /** Figma "Dot" tag: a status colour before the text. */
  dot?: StatusTone;
  /** Figma "Count" tag: a number after the text. */
  count?: number;
  disabled?: boolean;
  /** Docs and tests only. */
  forceState?: 'hover' | 'focus';
}

const tone = (t: StatusTone) => `var(--lds-color-icon-${t === 'neutral' ? 'subtlest' : t})`;

/**
 * Tag (custom; Figma "Tags"): a compact value people can remove or toggle. Not a status: statuses are Badges.
 * Removable tags have an x; toggle tags (onToggle) are buttons with aria-pressed and a checkbox.
 */
export function Tag({ text, label, size = 'md', onRemove, selected, onToggle, avatar, dot, count, disabled, forceState }: TagProps) {
  const body = <>
    {onToggle && <span className="lds-cbx" aria-hidden>{selected && <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg>}</span>}
    {avatar && <Avatar name={avatar.name} src={avatar.src} size="xs" />}
    {dot && <span className="lds-tag__dot" style={{ background: tone(dot) }} aria-hidden />}
    {label && <span className="lds-tag__label">{label}:</span>}
    <span className="lds-tag__text">{text}</span>
    {count != null && <span className="lds-tag__count">{count}</span>}
  </>;
  const cls = cx('lds-tag', onRemove && 'is-removable', avatar && 'has-avatar', selected && !onToggle && 'is-selected');
  if (onToggle) return <button type="button" className={cls} data-lds-size={size} data-lds-state={forceState} aria-pressed={!!selected} disabled={disabled} onClick={() => onToggle(!selected)}>{body}</button>;
  return (
    <span className={cls} data-lds-size={size} data-lds-state={forceState}>
      {body}
      {onRemove && <button type="button" className="lds-tag__remove" aria-label={`Remove ${label ? `${label}: ` : ''}${text}`} onClick={onRemove} disabled={disabled}><Icon name="x" size={size === 'sm' ? 12 : 14} /></button>}
    </span>
  );
}

export interface TagGroupProps {
  children: React.ReactNode;
  /** One line only: tags that do not fit collapse into "+N", whose tooltip lists them. */
  singleLine?: boolean;
  /** Shows "Clear all" when two or more tags are present. */
  onClearAll?: () => void;
  align?: 'start' | 'end';
  /** Accessible name of the group. */
  label?: string;
}
/** A wrapping row of tags with optional "Clear all"; singleLine collapses overflow into "+N". */
export function TagGroup({ children, singleLine, onClearAll, align = 'start', label = 'Tags' }: TagGroupProps) {
  const items = Children.toArray(children) as React.ReactElement<TagProps>[];
  const ref = useRef<HTMLDivElement>(null); const [fit, setFit] = useState(items.length);
  useLayoutEffect(() => {
    if (!singleLine || !ref.current) return; const el = ref.current;
    const measure = () => { const kids = [...el.querySelectorAll<HTMLElement>(':scope > .lds-tag:not(.is-more)')]; const right = el.getBoundingClientRect().right - 64;
      const n = kids.filter(k => k.getBoundingClientRect().right <= right).length; setFit(n < items.length ? Math.max(1, n) : items.length); };
    setFit(items.length); requestAnimationFrame(measure);
    const ro = new ResizeObserver(() => { setFit(items.length); requestAnimationFrame(measure); }); ro.observe(el); return () => ro.disconnect();
  }, [singleLine, items.length]);
  const shown = singleLine ? items.slice(0, fit) : items; const hidden = items.slice(shown.length);
  return (
    <div ref={ref} className={cx('lds-tags', singleLine && 'is-single', align === 'end' && 'is-end')} role="group" aria-label={label}>
      {shown}
      {hidden.length > 0 && <Tooltip content={hidden.map(h => h.props.text).join(', ')}><span className="lds-tag is-more" tabIndex={0} aria-label={`${hidden.length} more: ${hidden.map(h => h.props.text).join(', ')}`}>+{hidden.length}</span></Tooltip>}
      {onClearAll && items.length > 1 && <button type="button" className="lds-tags__clear" onClick={onClearAll}>Clear all</button>}
    </div>
  );
}
