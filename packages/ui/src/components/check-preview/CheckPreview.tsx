import React from 'react';
import { rem } from '../../lib/utils';
import { IconButton } from '../button/Button';
import { amountInWords, formatCurrency } from '../../lib/format';


/**
 * Print geometry for DLT 159 stock, check on top (Payroll Check Printing Guide).
 * Units are page pixels at 96 per inch: Letter is 816 x 1056, the check ends at the 3.5in perforation.
 */
export const DLT159 = {
  pageW: 816, perfY: 336,
  micrCharW: 12,          // 0.125in per character position (8 per inch)
  micrRightInset: 30,     // position 1 right edge is 5/16in from the right edge
  micrBaselineAbove: 18,  // baseline 3/16in above the check bottom
  clearBand: 60,          // bottom 5/8in carries MICR characters only
};

/** E-13B symbols: transit (U+2446) and on-us (U+2448). A real MICR font is required for printing. */
const SYM = { A: '\u2446', C: '\u2448' };

export interface MicrCell { ch: string; pos: number; }

/**
 * MICR layout as character positions counted from 1 at the right edge:
 * aux on-us (check number, 6 digits between on-us symbols) at 45 to 52, transit (routing between transit symbols) at 33 to 43,
 * account number from 31 followed by an on-us symbol. The amount field (1 to 12) stays blank.
 */
export function micrCells(routing: string, account: string, checkNumber: string | number): MicrCell[] {
  const r = String(routing).replace(/\D/g, ''), a = String(account).replace(/\D/g, ''), n = String(checkNumber).replace(/\D/g, '').padStart(6, '0');
  if (r.length !== 9 || a.length < 4 || a.length > 17) return [];
  const text = `C${n}C A${r}A ${a}C`;
  const end = 31 - a.length;
  const cells: MicrCell[] = [];
  for (let i = 0; i < text.length; i++) if (text[i] !== ' ') cells.push({ ch: text[i], pos: end + (text.length - 1 - i) });
  return cells;
}

/** ABA routing checksum (3-7-1 weights). */
export function isValidRouting(r: string): boolean {
  const d = r.replace(/\D/g, ''); if (d.length !== 9) return false;
  const w = [3, 7, 1, 3, 7, 1, 3, 7, 1];
  return d.split('').reduce((s, c, i) => s + Number(c) * w[i], 0) % 10 === 0;
}

export interface CheckPreviewProps {
  companyName: string; companyAddress: string[];
  bankName: string; payee: string; payeeAddress?: string[];
  amount: number; date: string; checkNumber: string | number;
  routing: string; account: string; memo?: string;
  signature?: string;
  /** Scale of the page (8.5in, 51rem) in the preview. */
  scale?: number;
  /** Shows the MICR clear band and position guides. */
  showGuides?: boolean;
}

/** Check face preview on DLT 159 stock. Everything Lumber prints is shown in check ink red. */
export function CheckPreview({ companyName, companyAddress, bankName, payee, payeeAddress = [], amount, date, checkNumber, routing, account, memo, signature, scale = 0.75, showGuides }: CheckPreviewProps) {
  const S = DLT159;
  const cells = micrCells(routing, account, checkNumber);
  const routingOk = isValidRouting(routing);
  return (
    <div className="lds-check" style={{ width: rem(S.pageW * scale), height: rem(S.perfY * scale) }}>
      <div className="lds-check__page" style={{ transform: `scale(${scale})`, width: rem(S.pageW), height: rem(S.perfY) }} role="img"
        aria-label={`Check ${checkNumber} to ${payee} for ${formatCurrency(amount, 'USD', { cents: true })}`}>
        <div className="lds-check__stock" />
        <div className="lds-check__company"><strong>{companyName}</strong>{companyAddress.map(l => <div key={l}>{l}</div>)}</div>
        <div className="lds-check__bank">{bankName}</div>
        <div className="lds-check__number">{String(checkNumber).padStart(6, '0')}</div>
        <div className="lds-check__date"><span className="lds-check__lbl">DATE</span>{date}</div>
        <div className="lds-check__words">{amountInWords(amount)} <span className="lds-check__stars">{'*'.repeat(8)}</span></div>
        <div className="lds-check__amount"><span className="lds-check__lbl">AMOUNT</span>{'**' + formatCurrency(amount, 'USD', { cents: true })}</div>
        <div className="lds-check__payee"><span className="lds-check__lbl">PAY TO THE ORDER OF</span><div>{payee}{payeeAddress.map(l => <div key={l}>{l}</div>)}</div></div>
        {memo && <div className="lds-check__memo"><span className="lds-check__lbl">MEMO</span>{memo}</div>}
        <div className="lds-check__sig"><span className="lds-check__sig-ink">{signature || ''}</span><div className="lds-check__sig-rule" /><div className="lds-check__sig-cap">Authorized signature</div></div>
        {showGuides && <div className="lds-check__clear" style={{ top: rem(S.perfY - S.clearBand), height: rem(S.clearBand) }} />}
        <div className="lds-check__micr" aria-label="MICR line">
          {cells.map((c, i) => (
            <span key={i} className="lds-check__mc" style={{ left: rem(S.pageW - S.micrRightInset - c.pos * S.micrCharW), top: rem(S.perfY - S.micrBaselineAbove - 16) }}>
              {c.ch === 'A' || c.ch === 'C' ? SYM[c.ch as 'A' | 'C'] : c.ch}
            </span>
          ))}
        </div>
        {!routingOk && <div className="lds-check__err">Routing number is not valid. Check the digits.</div>}
      </div>
    </div>
  );
}

/** Zoom control for the preview: secondary icon buttons around the percentage. */
export function ZoomControl({ value, onChange, min = 0.5, max = 1.5 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <div className="lds-zoom" role="group" aria-label="Zoom">
      <IconButton icon="minus" label="Zoom out" hierarchy="tertiary-gray" size="sm" disabled={value <= min} onClick={() => onChange(Math.max(min, +(value - 0.1).toFixed(2)))} />
      <span aria-live="polite">{Math.round(value * 100)}%</span>
      <IconButton icon="plus" label="Zoom in" hierarchy="tertiary-gray" size="sm" disabled={value >= max} onClick={() => onChange(Math.min(max, +(value + 0.1).toFixed(2)))} />
    </div>
  );
}
