/**
 * Lumber formatting standard.
 * Dates: three-letter month + day (Oct 30), weekday as "Fri, Oct 30", 12-hour time with AM/PM and timezone,
 * middle dot between date and time, en dash for ranges. Year only where the anchor is not visible.
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export type DateInput = Date | string | number;
const toDate = (d: DateInput) => (d instanceof Date ? d : new Date(typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d + 'T00:00:00' : d));

export interface DateFormatOptions { weekday?: boolean; year?: boolean; }

export function formatDate(d: DateInput, opts: DateFormatOptions = {}): string {
  const x = toDate(d);
  let s = `${MONTHS[x.getMonth()]} ${x.getDate()}`;
  if (opts.weekday) s = `${DAYS[x.getDay()]}, ${s}`;
  if (opts.year) s += `, ${x.getFullYear()}`;
  return s;
}

export function formatTime(d: DateInput, timeZoneLabel?: string): string {
  const x = toDate(d);
  let h = x.getHours(); const m = String(x.getMinutes()).padStart(2, '0');
  const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return `${h}:${m} ${ap}${timeZoneLabel ? ' ' + timeZoneLabel : ''}`;
}

export function formatDateTime(d: DateInput, timeZoneLabel?: string, opts: DateFormatOptions = {}): string {
  return `${formatDate(d, opts)} \u00b7 ${formatTime(d, timeZoneLabel)}`;
}

/** Range with an en dash. The year is added when the range crosses a year or when asked. */
export function formatDateRange(a: DateInput, b: DateInput, opts: { year?: boolean } = {}): string {
  const x = toDate(a), y = toDate(b);
  const crossYear = x.getFullYear() !== y.getFullYear();
  const left = formatDate(x, { year: crossYear });
  const right = formatDate(y, { year: crossYear || opts.year });
  return `${left} \u2013 ${right}`;
}

export function formatCurrency(n: number, currency = 'USD', opts: { cents?: boolean } = {}): string {
  const cents = opts.cents ?? true;
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 }).format(n);
}

export function formatHours(n: number): string {
  return `${n.toFixed(2)} hrs`;
}

export function formatPercent(n: number, digits = 1): string {
  return `${n.toFixed(digits)}%`;
}

/** Amount in words for checks: "One thousand two hundred thirty-four and 56/100". */
export function amountInWords(n: number): string {
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const chunk = (x: number): string => {
    const h = Math.floor(x / 100), r = x % 100;
    const parts: string[] = [];
    if (h) parts.push(`${ones[h]} hundred`);
    if (r) parts.push(r < 20 ? ones[r] : tens[Math.floor(r / 10)] + (r % 10 ? '-' + ones[r % 10] : ''));
    return parts.join(' ');
  };
  const dollars = Math.floor(Math.abs(n)); const cents = Math.round((Math.abs(n) - dollars) * 100);
  if (dollars === 0) return `Zero and ${String(cents).padStart(2, '0')}/100`;
  const scales = ['', ' thousand', ' million', ' billion'];
  const words: string[] = []; let v = dollars, i = 0;
  while (v > 0) { const c = v % 1000; if (c) words.unshift(chunk(c) + scales[i]); v = Math.floor(v / 1000); i++; }
  const s = words.join(' ');
  return `${s.charAt(0).toUpperCase()}${s.slice(1)} and ${String(cents).padStart(2, '0')}/100`;
}
