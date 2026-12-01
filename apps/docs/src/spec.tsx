import { remText } from './shared';
import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as UI from '../../../packages/ui/src';
import { tokens } from '../../../packages/tokens/src/tokens';
import type { SpecCase } from './registry/types';
import { CopyChip } from './shared';

/* ---------- reverse token index ---------- */
const hexToRgb = (h: string) => { const x = h.replace('#', ''); const f = x.length === 3 ? x.split('').map(c => c + c).join('') : x.slice(0, 6); return [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16)); };
const normColor = (v: string): string | null => {
  v = v.trim().toLowerCase();
  if (v.startsWith('#')) return `rgba(${hexToRgb(v).join(',')},1)`;
  const m = v.match(/rgba?\(([^)]+)\)/); if (!m) return null;
  const p = m[1].split(',').map(s => s.trim()); const a = p[3] === undefined ? 1 : Number(p[3]);
  return `rgba(${p.slice(0, 3).map(Number).join(',')},${+a.toFixed(2)})`;
};
const remToPx = (v: string) => v.replace(/(-?[\d.]+)rem/g, (_, n) => `${+n * 16}px`);
const normShadow = (v: string) => remToPx(v).split(/,(?![^(]*\))/).map(layer => {
  const c = normColor((layer.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}/i) || ['rgba(0,0,0,1)'])[0]) || '';
  const nums = (layer.replace(/rgba?\([^)]+\)|#[0-9a-f]{3,8}/gi, '').match(/-?[\d.]+/g) || []).map(Number);
  while (nums.length < 4) nums.push(0);
  return `${nums.slice(0, 4).join(',')}|${c}`;
}).join(';');
const COLOR = new Map<string, string[]>(); const SHADOW = new Map<string, string[]>(); const PX = new Map<string, string[]>(); const FONTS: Array<{ name: string; size: number; weight: number; line: number }> = [];
for (const [name, t] of Object.entries(tokens)) {
  if (t.group === 'palette') continue;
  const c = normColor(t.value); if (c && /^(#|rgb)/.test(t.value.trim())) COLOR.set(c, [...(COLOR.get(c) || []), name]);
  if (/shadow|focus/.test(name)) SHADOW.set(normShadow(t.value), [...(SHADOW.get(normShadow(t.value)) || []), name]);
  const pxv = /^-?[\d.]+rem$/.test(t.value) ? `${Math.round(parseFloat(t.value) * 16 * 100) / 100}px` : /^-?[\d.]+px$/.test(t.value) ? t.value : null;
  if (pxv) PX.set(pxv, [...(PX.get(pxv) || []), name]);
  const f = t.value.match(/^(\d{3}) ([\d.]+)(px|rem)\/([\d.]+)/); if (f) { const sz = f[3] === 'rem' ? +f[2] * 16 : +f[2]; FONTS.push({ name, weight: +f[1], size: sz, line: sz * +f[4] }); }
}
function colorToken(v: string, prop: string) {
  const list = COLOR.get(normColor(v) || '') || [];
  const pref = prop === 'background-color' ? ['color.background', 'elevation.surface'] : prop.startsWith('border') ? ['color.border'] : ['color.text', 'color.icon', 'color.link'];
  return list.find(n => pref.some(p => n.startsWith(p))) || list[0];
}
function pxToken(v: string, prop: string) {
  const list = PX.get(v) || []; const pref = prop.includes('radius') ? ['radius'] : /height|width/.test(prop) ? ['size', 'space'] : prop.includes('border-width') ? ['border.width'] : ['space'];
  return list.find(n => pref.some(p => n.startsWith(p)));
}

interface Row { prop: string; value: string; token?: string; swatch?: string; }
/** Overlay geometry is measured in px; position it in rem. */
const rem = (o: Record<string, number>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, `${v / 16}rem`]));
/** Computed px → rem for display; multi-value strings convert each part. 1px hairlines stay px. */
const asRem = remText;
function measure(el: Element): Row[] {
  const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); const rows: Row[] = [];
  const add = (prop: string, value: string, token?: string, swatch?: string) => rows.push({ prop, value, token, swatch });
  add('Size', `${+(r.width / 16).toFixed(3)} × ${+(r.height / 16).toFixed(3)}rem`, pxToken(`${Math.round(r.height)}px`, 'height') ? `height ${pxToken(`${Math.round(r.height)}px`, 'height')}` : undefined);
  const pad = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft];
  if (pad.some(p => p !== '0px')) {
    const uniq = Array.from(new Set(pad)); const show = uniq.length === 1 ? pad[0] : pad[0] === pad[2] && pad[1] === pad[3] ? `${pad[0]} ${pad[1]}` : pad.join(' ');
    add('Padding', asRem(show), show.split(' ').map(p => pxToken(p, 'padding') || p).join(' '));
  }
  const gap = cs.columnGap !== 'normal' && cs.columnGap !== '0px' ? cs.columnGap : cs.rowGap !== 'normal' && cs.rowGap !== '0px' ? cs.rowGap : null;
  if (gap && /flex|grid/.test(cs.display)) add('Gap', asRem(gap), pxToken(gap, 'gap'));
  const bw = cs.borderTopWidth;
  const bwTok = (w: string) => (w === '1px' ? 'border.width' : pxToken(w, 'border-width'));
  const tokPair = (w: string, col: string) => [bwTok(w), colorToken(col, 'border-color')].filter(Boolean).join(' + ') || undefined;
  if (bw !== '0px' && cs.borderTopStyle !== 'none' && !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.borderTopColor)) add('Border', `${asRem(bw)} solid`, tokPair(bw, cs.borderTopColor), cs.borderTopColor);
  else if (cs.borderBottomWidth !== '0px' && cs.borderBottomStyle !== 'none' && !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.borderBottomColor)) add('Border bottom', `${asRem(cs.borderBottomWidth)} solid`, tokPair(cs.borderBottomWidth, cs.borderBottomColor), cs.borderBottomColor);
  if (cs.borderTopLeftRadius !== '0px') add('Radius', parseFloat(cs.borderTopLeftRadius) >= 999 ? 'full' : asRem(cs.borderTopLeftRadius), pxToken(cs.borderTopLeftRadius, 'border-radius') || (parseFloat(cs.borderTopLeftRadius) >= 999 || cs.borderTopLeftRadius.endsWith('%') ? 'radius.full' : undefined));
  const bg = cs.backgroundColor;
  if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) add('Background', bg, colorToken(bg, 'background-color'), bg);
  else if (cs.backgroundImage && cs.backgroundImage !== 'none') add('Background', 'gradient', undefined);
  const size = parseFloat(cs.fontSize), weight = +cs.fontWeight, line = cs.lineHeight === 'normal' ? size * 1.2 : parseFloat(cs.lineHeight);
  const font = FONTS.find(f => f.size === size && f.weight === weight && Math.abs(f.line - line) < 1.5) || FONTS.find(f => f.size === size && f.weight === weight);
  add('Font', `${weight} ${+(size / 16).toFixed(4)}rem / ${+(line / size).toFixed(2)} (${size}px)`, font?.name);
  add('Text colour', cs.color, colorToken(cs.color, 'color'), cs.color);
  if (cs.boxShadow && cs.boxShadow !== 'none') { const t = SHADOW.get(normShadow(cs.boxShadow)); add('Shadow', t ? 'token' : cs.boxShadow.slice(0, 60), t?.[0]); }
  return rows;
}

/** Spec inspector: renders a case, measures the live DOM and maps every value back to its token. */
export function SpecInspector({ spec }: { spec: SpecCase }) {
  const stage = useRef<HTMLDivElement>(null); const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0); const [rows, setRows] = useState<Row[]>([]); const [rl, setRl] = useState<{ x: number; y: number; w: number; h: number; p: number[] } | null>(null);
  const [redline, setRedline] = useState(true);
  const parts = spec.parts.length ? spec.parts : [['Root', ':scope > *']] as Array<[string, string]>;
  const run = () => {
    const root = box.current; if (!root) return;
    let el: Element | null = null;
    try { el = parts[active][1] === ':scope > *' ? root.firstElementChild : root.querySelector(parts[active][1]); } catch { el = null; }
    if (!el) { setRows([]); setRl(null); return; }
    setRows(measure(el));
    const sr = stage.current!.getBoundingClientRect(); const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    setRl({ x: r.left - sr.left + stage.current!.scrollLeft, y: r.top - sr.top + stage.current!.scrollTop, w: r.width, h: r.height, p: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(parseFloat) });
  };
  useLayoutEffect(() => { run(); const t = setTimeout(run, 120); const t2 = setTimeout(run, 600); return () => { clearTimeout(t); clearTimeout(t2); }; }, [active, spec]);
  const mapped = rows.filter(r => r.token).length;
  return (
    <div className="ds-spec">
      <div className="ds-spec__stage" ref={stage}>
        <div className="ds-spec__case" ref={box}>{spec.render()}</div>
        {redline && rl && (
          <div className="ds-redline" style={rem({ left: 0, top: 0 })}>
            <div className="ds-redline__box" style={rem({ left: rl.x, top: rl.y, width: rl.w, height: rl.h })} />
            {rl.p[0] > 0 && <div className="ds-redline__pad" style={rem({ left: rl.x, top: rl.y, width: rl.w, height: rl.p[0] })} />}
            {rl.p[2] > 0 && <div className="ds-redline__pad" style={rem({ left: rl.x, top: rl.y + rl.h - rl.p[2], width: rl.w, height: rl.p[2] })} />}
            {rl.p[3] > 0 && <div className="ds-redline__pad" style={rem({ left: rl.x, top: rl.y + rl.p[0], width: rl.p[3], height: rl.h - rl.p[0] - rl.p[2] })} />}
            {rl.p[1] > 0 && <div className="ds-redline__pad" style={rem({ left: rl.x + rl.w - rl.p[1], top: rl.y + rl.p[0], width: rl.p[1], height: rl.h - rl.p[0] - rl.p[2] })} />}
            <span className="ds-redline__label" style={rem({ left: rl.x + rl.w + 6, top: rl.y + rl.h / 2 - 7 })}>{Math.round(rl.h)}</span>
            <span className="ds-redline__label" style={rem({ left: rl.x + rl.w / 2 - 12, top: rl.y + rl.h + 6 })}>{Math.round(rl.w)}</span>
          </div>
        )}
      </div>
      <div className="ds-spec__body">
        <div className="ds-spec__head"><h3>{spec.title}</h3><UI.Toggle size="sm" label="Redlines" checked={redline} onChange={setRedline} /></div>
        {parts.length > 1 && <div className="ds-spec__parts" role="tablist" aria-label="Part">{parts.map(([n]: [string, string], i: number) => <button key={n} type="button" role="tab" aria-selected={i === active} className={'ds-spec__part' + (i === active ? ' is-active' : '')} onClick={() => setActive(i)}>{n}</button>)}</div>}
        {rows.length === 0 ? <p className="ds-small" style={{ padding: '1rem' }}>Part not rendered in this case.</p> : (
          <table className="ds-table"><thead><tr><th>Property</th><th>Value</th><th>Token</th></tr></thead>
            <tbody>{rows.map(r => <tr key={r.prop}><td>{r.prop}</td><td className="ds-mono">{r.swatch && <span className="ds-swatch-dot" style={{ background: r.swatch }} />}{r.value}</td><td>{r.token ? <CopyChip text={r.token} /> : <span className="ds-small">{r.prop === 'Size' ? 'Content-driven' : 'No token'}</span>}</td></tr>)}</tbody></table>
        )}
        <div className="ds-small" style={{ padding: '0.5rem 1rem' }}>{mapped} of {rows.length} values map to tokens. Measured from the rendered component.</div>
      </div>
    </div>
  );
}

export function useSpecsFor(specs: SpecCase[], fallback?: () => React.ReactNode): SpecCase[] {
  return useMemo(() => (specs.length ? specs : fallback ? [{ title: 'Default', render: fallback, parts: [] }] : []), [specs]);
}
