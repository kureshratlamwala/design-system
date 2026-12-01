import React from 'react';
import { IconButton } from '../button/Button';

export interface PeriodNavigatorProps {
  /** The current period ("Sep 26 – Oct 2, 2026"). */
  label: React.ReactNode;
  onPrev?: () => void;
  onNext?: () => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  /** Names for the arrows ("Previous week"). */
  prevLabel?: string;
  nextLabel?: string;
  /** md 2.5rem (page headers) · sm 2.25rem (toolbars). */
  size?: 'sm' | 'md';
}

/** Period navigator (product, NEW): a bordered pill that steps through pay periods, weeks or months. */
export function PeriodNavigator({ label, onPrev, onNext, prevDisabled, nextDisabled, prevLabel = 'Previous period', nextLabel = 'Next period', size = 'md' }: PeriodNavigatorProps) {
  return (
    <div className="lds-period" role="group" aria-label="Period" data-lds-size={size}>
      <IconButton icon="chevron-left" label={prevLabel} hierarchy="tertiary-gray" size="xs" onClick={onPrev} disabled={prevDisabled || !onPrev} />
      <span className="lds-period__label" aria-live="polite">{label}</span>
      <IconButton icon="chevron-right" label={nextLabel} hierarchy="tertiary-gray" size="xs" onClick={onNext} disabled={nextDisabled || !onNext} />
    </div>
  );
}
