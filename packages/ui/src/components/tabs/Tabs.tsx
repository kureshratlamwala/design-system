import React, { useId } from 'react';
import MuiTabs from '@mui/material/Tabs';
import MuiTab from '@mui/material/Tab';
import { useControllable } from '../../lib/utils';
import { Badge } from '../badge/Badge';
import { Icon, IconName } from '../icon/Icon';

const NoIndicator = () => null;

export interface TabItem {
  id: string;
  label: string;
  /** Count after the label (Badge). */
  count?: number;
  icon?: IconName;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /**
   * Figma tab types.
   * underline: tabs in cards, modals and panels (default). underline-filled: the page-level tab bar (tinted active tab).
   * button-brand / button-gray: compact tabs inside a section. For switching a view or filter, use SegmentedControl instead.
   */
  type?: 'underline' | 'underline-filled' | 'button-brand' | 'button-gray';
  /** sm 0.875rem text (default) · md 1rem text (page-level tab bars). */
  size?: 'sm' | 'md';
  orientation?: 'horizontal' | 'vertical';
  /** Accessible name of the tab list. */
  label?: string;
  /** Links tabs to TabPanels: tab ids are `${idPrefix}-tab-${id}` and each controls `${idPrefix}-panel-${id}`. Pass the same idPrefix to TabPanel. */
  idPrefix?: string;
  /** Docs and tests only: forced state on the first unselected tab. */
  forceState?: 'hover' | 'focus';
}

/** Tabs (MUI Tabs): switch between views of the same page. Arrow keys move between tabs. Pair each tab with a TabPanel. */
export function Tabs({ items, value, defaultValue, onChange, type = 'underline', size = 'sm', orientation = 'horizontal', label = 'Tabs', idPrefix, forceState }: TabsProps) {
  const auto = useId(); const prefix = idPrefix ?? auto;
  const [cur, set] = useControllable(value, defaultValue ?? items[0]?.id ?? '', onChange);
  const firstOther = items.find(i => i.id !== cur && !i.disabled)?.id;
  return (
    <MuiTabs value={cur} onChange={(_, v) => set(v)} aria-label={label} orientation={orientation} data-lds-type={type} data-lds-orientation={orientation}
      // The underline is CSS on the selected tab (theme), so MUI's JS-measured indicator is not rendered.
      variant="standard" slots={{ indicator: NoIndicator }} data-lds-size={size}>
      {items.map(t => (
        <MuiTab key={t.id} value={t.id} disabled={t.disabled} id={`${prefix}-tab-${t.id}`} aria-controls={idPrefix ? `${idPrefix}-panel-${t.id}` : undefined} data-lds-size={size}
          data-lds-state={forceState && t.id === firstOther ? forceState : undefined}
          icon={t.icon ? <Icon name={t.icon} size={16} /> : undefined} iconPosition="start"
          label={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--lds-space-100)' }}>{t.label}{t.count != null && <Badge size="sm" shape="square" color={t.id === cur ? 'information' : 'neutral'} variant={t.id === cur ? 'bold' : 'subtle'} className="lds-tab__count">{t.count}</Badge>}</span>} />
      ))}
    </MuiTabs>
  );
}

export interface TabPanelProps { tabId: string; value: string; /** Same idPrefix as the Tabs. */ idPrefix: string; children: React.ReactNode }
/** The content of one tab. Hidden unless its tab is selected. */
export function TabPanel({ tabId, value, idPrefix, children }: TabPanelProps) {
  return <div role="tabpanel" id={`${idPrefix}-panel-${tabId}`} aria-labelledby={`${idPrefix}-tab-${tabId}`} hidden={tabId !== value} tabIndex={0}>{tabId === value && children}</div>;
}
