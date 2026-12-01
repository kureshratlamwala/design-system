import React from 'react';
import { IconButton } from '../button/Button';

export interface RecordPagerProps {
  /** 1-based position of the current record. */
  index: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  /** Noun for the accessible names ("employee"). */
  noun?: string;
}
/** Record pager (product, NEW): previous/next arrows with "3 of 12", for stepping through records inside a side panel. */
export function RecordPager({ index, total, onPrevious, onNext, noun = 'record' }: RecordPagerProps) {
  return (
    <span className="lds-pager" role="group" aria-label={`${noun[0].toUpperCase() + noun.slice(1)} ${index} of ${total}`}>
      <IconButton icon="chevron-up" label={`Previous ${noun}`} size="xs" hierarchy="secondary-gray" disabled={index <= 1} onClick={onPrevious} />
      <IconButton icon="chevron-down" label={`Next ${noun}`} size="xs" hierarchy="secondary-gray" disabled={index >= total} onClick={onNext} />
      <span aria-hidden>{index} of {total}</span>
    </span>
  );
}
