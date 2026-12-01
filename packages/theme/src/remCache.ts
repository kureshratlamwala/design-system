import createCache, { EmotionCache } from '@emotion/cache';
import { prefixer, Element } from 'stylis';

/** Root font size the rem values are based on (browser default). */
export const REM_BASE = 16;

/** "16" + "px" → "1rem". Hairlines (≤ 1px) stay in px so 1px borders never blur or vanish at zoom levels. */
export function pxToRem(value: string): string {
  return value.replace(/(-?\d*\.?\d+)px\b/g, (m, n: string) => (Math.abs(Number(n)) <= 1 ? m : `${Number((Number(n) / REM_BASE).toFixed(4))}rem`));
}

/**
 * Stylis plugin: rewrites every px length in every declaration to rem before it reaches the page.
 * MUI and MUI X hard-code px in their own component styles (button padding, chip margins, picker widths);
 * this makes the whole stylesheet rem-based without overriding each one.
 */
export function remPlugin(element: Element) {
  if (element.type === 'decl' && typeof element.value === 'string' && element.value.includes('px')) {
    element.value = pxToRem(element.value);
    if (typeof element.children === 'string') element.children = pxToRem(element.children);
  }
}

/** Emotion cache used by LumberProvider: rem conversion first, then vendor prefixing (emotion's default). */
export function createLumberCache(key = 'lds'): EmotionCache {
  return createCache({ key, stylisPlugins: [remPlugin, prefixer] });
}
