import React from 'react';
import { LumberProvider as ThemeProvider, LumberProviderProps } from '../../theme/src';
import { ToastProvider } from './components/toast/Toast';
import { DensityProvider, type Density } from './lib/density';

/**
 * Mount once at the app root: theme, tokens, baseline, date adapter, MUI X licence and the toast stack.
 * density="compact" makes buttons, fields, selects and tables default to their compact sizes together (explicit sizes still win).
 */
export function LumberProvider({ children, density, ...p }: LumberProviderProps & { density?: Density }) {
  return <ThemeProvider {...p}><DensityProvider density={density}><ToastProvider>{children}</ToastProvider></DensityProvider></ThemeProvider>;
}
