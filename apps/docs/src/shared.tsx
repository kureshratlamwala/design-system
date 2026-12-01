import React, { useEffect, useState } from 'react';
import * as UI from '../../../packages/ui/src';

/** Minimal TSX/CSS highlighter: comments, strings, keywords, JSX tags, numbers. */
const RULES: Array<[RegExp, string]> = [
  [/\/\*[\s\S]*?\*\/|\/\/[^\n]*/y, 'c'], [/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/y, 's'],
  [/<\/?[A-Za-z][\w.]*/y, 't'], [/\b(import|from|export|const|let|function|return|interface|type|extends|default|new|await|async|if|else|true|false|null|undefined)\b/y, 'k'],
  [/--[\w-]+/y, 'v'], [/#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|ms|%|em)?\b/y, 'n'],
];
export function highlight(code: string): React.ReactNode[] {
  const out: React.ReactNode[] = []; let i = 0, buf = '', key = 0;
  while (i < code.length) {
    let hit = false;
    for (const [re, cls] of RULES) { re.lastIndex = i; const m = re.exec(code); if (m && m.index === i && m[0].length) { if (buf) { out.push(buf); buf = ''; } out.push(<span key={key++} className={`hl-${cls}`}>{m[0]}</span>); i += m[0].length; hit = true; break; } }
    if (!hit) buf += code[i++];
  }
  if (buf) out.push(buf);
  return out;
}

export function useCopy(): [string | null, (text: string, id?: string) => void] {
  const [done, setDone] = useState<string | null>(null);
  return [done, (text, id = 'x') => {
    const ok = () => { setDone(id); setTimeout(() => setDone(null), 1600); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(ok, () => { if (fallbackCopy(text)) ok(); });
    else if (fallbackCopy(text)) ok();
  }];
}
function fallbackCopy(text: string) {
  try { const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); const r = document.execCommand('copy'); t.remove(); return r; } catch { return false; }
}

export function CodeBlock({ code, label, maxHeight = 26.25, actions }: { code: string; label?: string; /** rem */ maxHeight?: number; actions?: React.ReactNode }) {
  const [done, copy] = useCopy();
  return (
    <div className="ds-code">
      <div className="ds-code__bar">
        <span className="ds-code__label">{label}</span>
        <span className="ds-code__actions">{actions}<button type="button" className="ds-code__btn" onClick={() => copy(code)}><UI.Icon name={done ? 'check' : 'copy'} size={16} />{done ? 'Copied' : 'Copy'}</button></span>
      </div>
      <pre style={{ maxHeight: `${maxHeight}rem` }} tabIndex={0} aria-label={label ? `${label} code` : 'Code'}><code>{highlight(code)}</code></pre>
    </div>
  );
}

export function CopyChip({ text, children }: { text: string; children?: React.ReactNode }) {
  const [done, copy] = useCopy();
  return <button type="button" className="ds-copychip" onClick={() => copy(text)} title={`Copy ${text}`}>{children ?? text}<UI.Icon name={done ? 'check' : 'copy'} size={12} /></button>;
}

export function Section({ title, description, actions, children, id }: { title: string; description?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode; id?: string }) {
  return (
    <section className="ds-section" id={id}>
      <div className="ds-section__head"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{actions && <div className="ds-section__actions">{actions}</div>}</div>
      {children}
    </section>
  );
}

export function PageTitle({ title, description, meta, actions }: { title: string; description?: React.ReactNode; meta?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <header className="ds-pagetitle">
      <div><div className="ds-pagetitle__row"><h1>{title}</h1>{meta}</div>{description && <p>{description}</p>}</div>
      {actions && <div className="ds-pagetitle__actions">{actions}</div>}
    </header>
  );
}

export function Stat({ label, value, note }: { label: string; value: React.ReactNode; note?: React.ReactNode }) {
  return <div className="ds-stat"><div className="ds-stat__label">{label}</div><div className="ds-stat__value">{value}</div>{note && <div className="ds-stat__note">{note}</div>}</div>;
}

export const PHASE: Record<string, { label: string; appearance: UI.BadgeColor }> = {
  'general-availability': { label: 'General availability', appearance: 'success' }, beta: { label: 'Beta', appearance: 'information' }, alpha: { label: 'Alpha', appearance: 'discovery' },
  caution: { label: 'Caution', appearance: 'warning' }, deprecated: { label: 'Deprecated', appearance: 'neutral' }, experimental: { label: 'Alpha', appearance: 'discovery' }, stable: { label: 'General availability', appearance: 'success' },
};
export function PhaseLozenge({ phase }: { phase: string }) { const p = PHASE[phase] || PHASE.beta; return <UI.Badge size="sm" color={p.appearance}>{p.label}</UI.Badge>; }
export const StatusBadge = ({ status }: { status: string }) => <PhaseLozenge phase={status} />;

/*
 * Routing. Pages keep short route ids ("c-side-panel--usage", "level-atom", "foundations"); the address bar shows real paths
 * (/components/side-panel/usage, /atoms, /foundations/tokens). Old hash links (#c-side-panel) still work: they redirect.
 */
const FIXED: Array<[string, string]> = [['home', '/'], ['get-started', '/get-started'], ['foundations', '/foundations/tokens'],
  ['iconography', '/foundations/icons'], ['theme', '/foundations/mui-theme'], ['whats-new', '/whats-new'], ['fixtures', '/fixtures']];
/** Route id → URL path. */
export function routeHref(route: string): string {
  const f = FIXED.find(([r]) => r === route); if (f) return f[1];
  if (route.startsWith('level-')) return `/${route.slice(6)}s`;
  if (route.startsWith('c-')) { const [id, tab] = route.slice(2).split('--'); return `/components/${id}${tab ? `/${tab}` : ''}`; }
  return `/${route}`;
}
/** URL path → route id. */
export function pathRoute(pathname: string): string {
  const p = pathname.replace(/\/+$/, '') || '/';
  const f = FIXED.find(([, h]) => h === p); if (f) return f[0];
  const lv = p.match(/^\/(atom|molecule|organism|template|pattern)s$/); if (lv) return `level-${lv[1]}`;
  const c = p.match(/^\/components\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/); if (c) return `c-${c[1]}${c[2] ? `--${c[2]}` : ''}`;
  return p.slice(1);
}
const ROUTE_EVENT = 'lds-route';
export function go(route: string) {
  const href = routeHref(route);
  if (location.pathname !== href) history.pushState(null, '', href);
  window.dispatchEvent(new Event(ROUTE_EVENT));
}
/** Old hash links (#c-side-panel, #fixtures) redirect to their path once, so bookmarks and the test suite keep working. */
function readRoute(): string {
  const h = location.hash.replace(/^#/, '');
  if (h && /^(home|get-started|foundations|iconography|theme|whats-new|fixtures|level-|c-)/.test(h)) { history.replaceState(null, '', routeHref(h)); }
  return pathRoute(location.pathname);
}
/** The current route id; updates on navigation, back and forward. In-app links are plain <a href> paths handled here. */
export function useHash(): string {
  const [r, set] = useState(readRoute);
  useEffect(() => {
    const f = () => { set(readRoute()); document.querySelector('.ds-main')?.scrollTo({ top: 0 }); };
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a'); if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
      if ((a.getAttribute('href') || '#').startsWith('#')) return; // in-page anchors and demo links
      const url = new URL(a.href, location.href); if (url.origin !== location.origin) return;
      e.preventDefault(); history.pushState(null, '', url.pathname); f();
    };
    window.addEventListener('popstate', f); window.addEventListener(ROUTE_EVENT, f); document.addEventListener('click', click);
    return () => { window.removeEventListener('popstate', f); window.removeEventListener(ROUTE_EVENT, f); document.removeEventListener('click', click); };
  }, []);
  return r;
}

export function relTime(iso: string) { try { return UI.formatDateTime(iso); } catch { return iso; } }

declare const __LOGO__: string;
/** Lumber logo (white mark) for examples and patterns. */
export const LOGO: string = typeof __LOGO__ !== 'undefined' ? __LOGO__ : '';

/** Browser values are px; the docs show rem (16 = 1rem at the default root size). "2.25rem" → "2.25rem", "0.75rem 1rem" → "0.75rem 1rem". 1px hairlines stay px. */
export function remText(v: string | number): string {
  // Divide by the page's real root size, so the docs stay right when someone enlarges their browser font.
  const root = typeof document !== 'undefined' ? parseFloat(getComputedStyle(document.documentElement).fontSize) || 16 : 16;
  if (typeof v === 'number') return Math.abs(v) <= 1 ? `${v}px` : `${+(v / root).toFixed(4)}rem`;
  return v.replace(/(-?\d*\.?\d+)px\b/g, (m, n) => (+n === 0 ? '0' : Math.abs(+n) <= 1 ? m : `${+(+n / root).toFixed(4)}rem`));
}
