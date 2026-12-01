import React from 'react';
import MuiPagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import { cx } from '../../lib/utils';
import { Icon } from '../icon/Icon';
import { Select } from '../select/Select';
import { IconButton } from '../button/Button';

export interface PaginationProps {
  /** 1-based current page. */
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  pageSizeOptions?: number[];
  /** Shows the rows-per-page select. */
  onPageSizeChange?: (size: number) => void;
  /** full: range, rows per page and page numbers (tables). minimal: "Page 3 of 13" between arrows (cards, narrow panels). */
  variant?: 'full' | 'minimal';
  /** Noun for the range ("1–25 of 312 employees"). */
  noun?: string;
}

/** Pagination (MUI Pagination): for tables and lists. Under 36rem wide the page numbers collapse to "Page 3 of 13". */
export function Pagination({ page, pageSize, total, onPageChange, pageSizeOptions = [10, 25, 50, 100], onPageSizeChange, variant = 'full', noun }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1; const to = Math.min(total, page * pageSize);
  const nav = <MuiPagination count={pages} page={page} onChange={(_, p) => onPageChange(p)} siblingCount={1} boundaryCount={1} hidePrevButton={false} hideNextButton={false}
    renderItem={item => <PaginationItem {...item} slots={{ previous: () => <><Icon name="arrow-left" size={16} /><span className="lds-pagination__size-text">Previous</span></>, next: () => <><span className="lds-pagination__size-text">Next</span><Icon name="arrow-right" size={16} /></> }} />}
    getItemAriaLabel={(type, p) => type === 'page' ? `Page ${p}` : type === 'previous' ? 'Previous page' : type === 'next' ? 'Next page' : type} />;
  return (
    <nav className={cx('lds-pagination', variant === 'minimal' && 'lds-pagination--minimal')} aria-label="Pagination">
      <div className="lds-pagination__inner">
        {variant === 'full' && <div className="lds-pagination__info">
          <span aria-live="polite">{from}–{to} of {total.toLocaleString('en-US')}{noun ? ` ${noun}` : ''}</span>
          {onPageSizeChange && <span className="lds-pagination__size"><span className="lds-pagination__size-text">Rows per page</span>
            <Select aria-label="Rows per page" size="sm" searchable={false} value={String(pageSize)} options={pageSizeOptions.map(n => ({ value: String(n), label: String(n) }))} onChange={v => onPageSizeChange(Number(v))} /></span>}
        </div>}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {variant === 'minimal'
            ? <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--lds-space-150)' }}>
                <IconButton icon="arrow-left" label="Previous page" size="sm" hierarchy="secondary-gray" disabled={page <= 1} onClick={() => onPageChange(page - 1)} />
                <span aria-live="polite" style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>Page {page} of {pages}</span>
                <IconButton icon="arrow-right" label="Next page" size="sm" hierarchy="secondary-gray" disabled={page >= pages} onClick={() => onPageChange(page + 1)} />
              </span>
            : <>{nav}<span className="lds-pagination__status">Page {page} of {pages}</span></>}
        </div>
      </div>
    </nav>
  );
}
