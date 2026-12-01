import React from 'react';
import { ThemeProvider, Theme } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import { createLumberCache } from './remCache';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import { LocalizationProvider } from '@mui/x-date-pickers-pro/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import { LicenseInfo } from '@mui/x-license';
import { tokensCss } from '../../tokens/src/tokens';
import { lumberTheme } from './createLumberTheme';

/** One cache per page: every style MUI emits goes through the rem converter. */
const lumberCache = createLumberCache();

const TOKENS_CSS = tokensCss();

export interface LumberProviderProps {
  children: React.ReactNode;
  /** MUI X Premium licence key. Without it, the data grid and range pickers show a watermark. */
  muiXLicenseKey?: string;
  /** Only for tests and Storybook-style sandboxes. Product code never replaces the theme. */
  theme?: Theme;
  /** Skip CssBaseline when mounting inside an app that already has one. */
  disableBaseline?: boolean;
}

let licensed = false;

/**
 * LumberProvider: mount once at the app root. It provides:
 * - the Lumber design tokens as CSS variables (no separate CSS import needed);
 * - the Lumber MUI theme (also restyles any MUI component already in the app);
 * - CssBaseline;
 * - the date adapter for pickers (dayjs, US formats);
 * - the MUI X licence;
 * - a style cache that writes every length in rem (MUI's own px included). Hairlines stay 1px.
 */
export function LumberProvider({ children, muiXLicenseKey, theme = lumberTheme, disableBaseline }: LumberProviderProps) {
  if (muiXLicenseKey && !licensed) { LicenseInfo.setLicenseKey(muiXLicenseKey); licensed = true; }
  return (
    <CacheProvider value={lumberCache}>
      <ThemeProvider theme={theme}>
        <GlobalStyles styles={TOKENS_CSS} />
        {!disableBaseline && <CssBaseline />}
        <LocalizationProvider dateAdapter={AdapterDayjs} dateFormats={{ fullTime12h: 'h:mm A', hours12h: 'h' }}>{children}</LocalizationProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}
