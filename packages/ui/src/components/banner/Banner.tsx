import React, { Children, useEffect, useRef, useState } from 'react';
import { Icon } from '../icon/Icon';
import { IconButton, Button } from '../button/Button';
import { MESSAGE_ICON } from '../section-message/SectionMessage';

export interface BannerProps {
  appearance?: 'information' | 'success' | 'warning' | 'error' | 'neutral';
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** Up to two actions at the end of the row (Figma: Dismiss · View changes). */
  actions?: Array<{ label: string; onClick: () => void; primary?: boolean }>;
  onDismiss?: () => void;
}

/** Banner (custom; Figma single-row alert): a page-level notice at the top of a page or panel. One per page. */
export function Banner({ appearance = 'information', title, children, actions, onDismiss }: BannerProps) {
  return (
    <div className="lds-banner" data-lds-appearance={appearance} role={appearance === 'error' ? 'alert' : 'status'}>
      <span className="lds-banner__icon" aria-hidden><Icon name={MESSAGE_ICON[appearance]} size={20} /></span>
      <div className="lds-banner__body">{title && <div className="lds-banner__title">{title}</div>}{children && <div className="lds-banner__text">{children}</div>}</div>
      {(actions?.length || onDismiss) && <div className="lds-banner__actions">
        {actions?.map(a => <Button key={a.label} size="sm" hierarchy={a.primary ? 'primary' : 'tertiary-gray'} onClick={a.onClick}>{a.label}</Button>)}
        {onDismiss && <IconButton icon="x" label="Dismiss" size="sm" hierarchy="tertiary-gray" onClick={onDismiss} />}
      </div>}
    </div>
  );
}

export interface BannerCarouselProps {
  children: React.ReactNode;
  /** Auto-advance interval in ms; paused on hover and focus, off with reduced motion. */
  interval?: number;
  label?: string;
}
/** Several banners in one slot: the next one peeks in; arrows and a counter page through them. */
export function BannerCarousel({ children, interval = 30000, label = 'Notifications' }: BannerCarouselProps) {
  const slides = Children.toArray(children); const [i, setI] = useState(0); const paused = useRef(false);
  useEffect(() => {
    if (slides.length < 2 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!paused.current) setI(x => (x + 1) % slides.length); }, interval); return () => clearInterval(t);
  }, [slides.length, interval]);
  return (
    <section className="lds-carousel" aria-roledescription="carousel" aria-label={label} onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)} onFocus={() => (paused.current = true)} onBlur={() => (paused.current = false)}>
      <div className="lds-carousel__viewport"><div className="lds-carousel__track" style={{ transform: `translateX(calc(${-i} * (var(--lds-component-carousel-slide) + var(--lds-space-150))))` }}>
        {slides.map((s, k) => <div key={k} className={'lds-carousel__slide' + (k === i ? ' is-active' : '')} aria-hidden={k !== i} {...({ inert: k !== i ? '' : undefined } as object)} onClick={() => setI(k)} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${slides.length}`}>{s}</div>)}
      </div></div>
      {slides.length > 1 && <div className="lds-carousel__nav"><span aria-live="polite">{i + 1} of {slides.length}</span>
        <IconButton icon="chevron-left" label="Previous" size="xs" hierarchy="secondary-gray" onClick={() => setI((i - 1 + slides.length) % slides.length)} />
        <IconButton icon="chevron-right" label="Next" size="xs" hierarchy="secondary-gray" onClick={() => setI((i + 1) % slides.length)} /></div>}
    </section>
  );
}
