import React, { createContext, useContext } from 'react';

/** comfortable: product default sizes · compact: dense screens (reports, data entry). Set once on LumberProvider. */
export type Density = 'comfortable' | 'compact';
export const DensityContext = createContext<Density>('comfortable');
export const useDensity = () => useContext(DensityContext);
/** Default control size for the current density when a component gets no size. */
export function useDefaultSize<S extends string>(size: S | undefined, comfortable: S, compact: S): S {
  const d = useDensity();
  return size ?? (d === 'compact' ? compact : comfortable);
}
export function DensityProvider({ density = 'comfortable', children }: { density?: Density; children: React.ReactNode }) {
  return <DensityContext.Provider value={density}>{children}</DensityContext.Provider>;
}
