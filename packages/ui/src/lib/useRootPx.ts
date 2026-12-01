import { useEffect, useState } from 'react';

/**
 * The page's root font size in px. MUI X layout engines (DataGrid, Charts) take pixel numbers; components keep their
 * sizes in rem and convert with this, so they scale with the root font size like everything else.
 */
export function useRootPx() {
  const read = () => (typeof document !== 'undefined' ? parseFloat(getComputedStyle(document.documentElement).fontSize) || 16 : 16);
  const [px, setPx] = useState(read);
  useEffect(() => { const ro = new ResizeObserver(() => setPx(read())); ro.observe(document.documentElement); return () => ro.disconnect(); }, []);
  return px;
}
