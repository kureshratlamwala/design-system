import React from 'react';
import MuiSkeleton from '@mui/material/Skeleton';
import { rem } from '../../lib/utils';

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  /** text: radius 0.375rem · rect: radius 0.5rem · circle. */
  shape?: 'text' | 'rect' | 'circle';
  className?: string;
}

/** Skeleton (MUI Skeleton): placeholder in the shape of loading content. */
export function Skeleton({ width = '100%', height = 14, shape = 'text', className }: SkeletonProps) {
  return <MuiSkeleton variant={shape === 'circle' ? 'circular' : shape === 'rect' ? 'rounded' : 'text'} width={rem(width)} height={rem(height)} className={className} aria-hidden />;
}
