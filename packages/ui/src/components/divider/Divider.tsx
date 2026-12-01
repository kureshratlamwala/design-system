import React from 'react';
import MuiDivider from '@mui/material/Divider';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  /** subtle for dividers inside a surface. */
  appearance?: 'default' | 'subtle';
}

/** Divider (MUI Divider): a 1px rule. */
export function Divider({ orientation = 'horizontal', appearance = 'default' }: DividerProps) {
  return <MuiDivider orientation={orientation} flexItem={orientation === 'vertical'} style={appearance === 'subtle' ? { borderColor: 'var(--lds-color-border-subtle)' } : undefined} />;
}
