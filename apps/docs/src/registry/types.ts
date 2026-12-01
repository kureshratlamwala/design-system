import type React from 'react';

export type Phase = 'general-availability' | 'beta' | 'alpha' | 'caution' | 'deprecated';
export interface Example { id: string; title: string; description?: string; render: () => React.ReactNode; /** Explicit code when the example is stateful; otherwise serialized from render(). */ code?: string; /** Lay the example out full width. */ wide?: boolean; }
export interface SpecCase { title: string; render: () => React.ReactNode; /** Parts to measure: [name, CSS selector inside the case]. The first is the root. */ parts: Array<[string, string]>; }
export interface Practice { text: string; render?: () => React.ReactNode; }
export interface Usage {
  anatomy: Array<[string, string]>;
  appearances?: Array<{ title: string; description: string; render: () => React.ReactNode }>;
  when: string[];
  whenNot?: string[];
  bestPractices?: string[];
  dos: Practice[];
  donts: Practice[];
  content?: string[];
  accessibility: string[];
}
export interface ComponentDoc {
  id: string;
  name: string;
  category: string;
  phase: Phase;
  version: string;
  /** One sentence, Atlassian style: what it is and what it is for. */
  description: string;
  /** Source folders (components/<folder> or primitives). */
  folders: string[];
  exports: string[];
  /** Prop interfaces extracted from the source. */
  api: string[];
  examples: Example[];
  usage: Usage;
  specs: SpecCase[];
  related: string[];
  origin: string[];
}

export const CATEGORIES = ['Forms and input', 'Images and icons', 'Labels', 'Layout and structure', 'Loading', 'Messaging', 'Navigation', 'Overlays and layering', 'Status indicators', 'Text and data display', 'Primitives', 'Lumber payroll'];
export const O = { payroll: 'Payroll run', gl: 'General ledger', vac: 'Vacation pay', time: 'Time off', rec: 'Recurring earnings', tax: 'Tax center', hol: 'Holiday calendar', push: 'Push to payroll', apg: 'Assign pay group', union: 'Union agent', bank: 'Bank accounts', stub: 'Paystub and stationery', fig: 'Figma LDS 1.0.0', md: 'DESIGN.md' };
