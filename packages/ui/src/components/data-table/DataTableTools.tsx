import React, { createContext, useContext, useEffect, useState } from 'react';
import { GridPreferencePanelsValue, gridFilterModelSelector, type GridApiPremium, type GridInitialState } from '@mui/x-data-grid-premium';
import { Button, IconButton } from '../button/Button';
import { Badge } from '../badge/Badge';
import { DropdownMenu } from '../dropdown-menu/DropdownMenu';
import { Select } from '../select/Select';

/** The DataTable's grid, shared with its toolbar parts (columns, filters, export, undo, views). */
export const DataTableContext = createContext<React.MutableRefObject<GridApiPremium | null> | null>(null);
function useTableApi(name: string) {
  const ref = useContext(DataTableContext);
  if (!ref) throw new Error(`${name} must be inside a DataTable (put it in the DataTable's toolbar).`);
  return ref;
}
/** Re-render when the grid changes (history, filters). */
function useGridTick(ref: React.MutableRefObject<GridApiPremium | null>) {
  const [, set] = useState(0);
  useEffect(() => { const api = ref.current; if (!api?.subscribeEvent) return; set(n => n + 1); return api.subscribeEvent('stateChange', () => set(n => n + 1)); }, [ref]);
}

/** "Edit columns": show, hide and reorder columns (MUI X columns panel). On by default on every table. */
export function DataTableColumnsButton({ label = 'Edit columns' }: { label?: string }) {
  const ref = useTableApi('DataTableColumnsButton');
  return <Button hierarchy="secondary-gray" size="sm" leadingIcon="columns-03" onClick={() => ref.current?.showPreferences(GridPreferencePanelsValue.columns)}>{label}</Button>;
}

/** "Advanced filters": rule-based filters (MUI X filter panel, Pro multi-filters). The count shows applied rules. */
export function DataTableFiltersButton({ label = 'Advanced filters' }: { label?: string }) {
  const ref = useTableApi('DataTableFiltersButton'); useGridTick(ref);
  // The toolbar renders before the grid: its state exists only after the first commit.
  const items = ref.current?.state?.filter ? gridFilterModelSelector(ref as never).items : [];
  const n = items.filter(i => (i.value != null && i.value !== '') || /empty/i.test(i.operator)).length;
  return <Button hierarchy="secondary-gray" size="sm" leadingIcon="filter-funnel-01" onClick={() => ref.current?.showFilterPanel()} className={n ? 'lds-filterbar__toggle is-applied' : undefined}>
    {label}{n > 0 && <Badge size="sm" shape="square" variant="bold" color="information" label={`${n} rules applied`}>{n}</Badge>}</Button>;
}

/** Export menu: Excel (Premium), CSV and print. Exports what is visible: filters, sort and columns apply. */
export function DataTableExportMenu({ fileName = 'export', formats = ['excel', 'csv', 'print'] }: { fileName?: string; formats?: Array<'excel' | 'csv' | 'print'> }) {
  const ref = useTableApi('DataTableExportMenu');
  const items = [
    formats.includes('excel') && { id: 'excel', label: 'Download Excel', icon: 'file-download-02' as const, onSelect: () => ref.current?.exportDataAsExcel({ fileName }) },
    formats.includes('csv') && { id: 'csv', label: 'Download CSV', icon: 'file-06' as const, onSelect: () => ref.current?.exportDataAsCsv({ fileName }) },
    formats.includes('print') && { id: 'print', label: 'Print', icon: 'printer' as const, onSelect: () => ref.current?.exportDataAsPrint() },
  ].filter(Boolean) as Array<{ id: string; label: string; icon: 'file-download-02'; onSelect: () => void }>;
  return <DropdownMenu label="Export" items={items} trigger={t => <Button {...t} hierarchy="secondary-gray" size="sm" leadingIcon="download-01" trailingIcon="chevron-down">Export</Button>} />;
}

/** Undo and redo for editable tables (Premium; also Ctrl+Z and Ctrl+Shift+Z). */
export function DataTableUndoRedo() {
  const ref = useTableApi('DataTableUndoRedo'); useGridTick(ref);
  const h = ref.current?.state ? ref.current.history : undefined;
  return <span style={{ display: 'inline-flex', gap: 'var(--lds-space-050)' }}>
    <IconButton icon="flip-backward" label="Undo" hierarchy="secondary-gray" size="sm" disabled={!h?.canUndo()} onClick={() => h?.undo()} />
    <IconButton icon="flip-forward" label="Redo" hierarchy="secondary-gray" size="sm" disabled={!h?.canRedo()} onClick={() => h?.redo()} />
  </span>;
}

export interface TableView { id: string; label: string; state: GridInitialState }
/** Saved views: restore columns, sort and filters in one step; "Save view" stores the current layout. */
export function DataTableViews({ views, value, onChange, onSave }: { views: TableView[]; value?: string; onChange?: (id: string) => void; onSave?: (state: GridInitialState) => void }) {
  const ref = useTableApi('DataTableViews');
  return <span style={{ display: 'inline-flex', gap: 'var(--lds-space-100)', alignItems: 'center' }}>
    <Select aria-label="Saved view" size="sm" options={views.map(v => ({ value: v.id, label: v.label }))} value={value ?? null} placeholder="Saved views"
      onChange={id => { const v = views.find(x => x.id === id); if (v && id) { ref.current?.restoreState(v.state); onChange?.(id); } }} />
    {onSave && <Button hierarchy="tertiary-gray" size="sm" leadingIcon="plus" onClick={() => ref.current && onSave(ref.current.exportState())}>Save view</Button>}
  </span>;
}
