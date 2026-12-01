import React, { useEffect, useMemo, useState } from 'react';
import { Modal } from '../modal/Modal';
import { Button } from '../button/Button';
import { SegmentedControl } from '../segmented-control/SegmentedControl';
import { SearchField } from '../text-field/TextField';
import { DataTable, type DataColumn } from '../data-table/DataTable';

export interface PickerEmployee { id: string; name: string; /** "Carpenter · EMP-1042". */ meta?: string; [key: string]: unknown }
export interface EmployeePickerProps<E extends PickerEmployee = PickerEmployee> {
  open: boolean;
  onClose: () => void;
  /** Called with the chosen ids. */
  onConfirm: (ids: string[]) => void;
  employees: E[];
  /** Columns after Employee (trade, pay group, status). */
  columns?: DataColumn<E>[];
  /** Already chosen when the picker opens. */
  defaultSelected?: string[];
  title?: string;
  /** Primary button label for the count ("Add 3 employees"). */
  confirmLabel?: (count: number) => string;
  /** FilterChip elements under the search. */
  filters?: React.ReactNode;
  /** Docs only. */
  inline?: boolean;
}

/** Employee picker (MUI Dialog + DataGridPremium): choose employees from a searchable, filterable table. All / Selected tabs show the running count. */
export function EmployeePicker<E extends PickerEmployee>({ open, onClose, onConfirm, employees, columns = [], defaultSelected = [], title = 'Select employees',
  confirmLabel = n => (n ? `Add ${n} employee${n === 1 ? '' : 's'}` : 'Add employees'), filters, inline }: EmployeePickerProps<E>) {
  const [sel, setSel] = useState<string[]>(defaultSelected); const [tab, setTab] = useState('all'); const [q, setQ] = useState('');
  useEffect(() => { if (open) { setSel(defaultSelected); setTab('all'); setQ(''); } }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const rows = useMemo(() => employees.filter(e => (tab === 'all' || sel.includes(e.id)) && (!q || `${e.name} ${e.meta ?? ''}`.toLowerCase().includes(q.toLowerCase()))), [employees, tab, sel, q]);
  const cols: DataColumn<E>[] = [{ field: 'name', header: 'Employee', type: 'person', width: 16, pinned: 'left', secondary: (r: E) => r.meta ?? '' }, ...columns];
  return (
    <Modal inline={inline} open={open} onClose={onClose} title={title} size="xl"
      footer={<><Button hierarchy="secondary-gray" onClick={onClose}>Cancel</Button><Button disabled={!sel.length} onClick={() => onConfirm(sel)}>{confirmLabel(sel.length)}</Button></>}>
      <div className="lds-picker">
        <div className="lds-picker__controls">
          <SegmentedControl label="Show" value={tab} onChange={setTab} items={[{ value: 'all', label: 'All', count: employees.length }, { value: 'selected', label: 'Selected', count: sel.length }]} />
          <SearchField aria-label="Search employees" placeholder="Search by name or ID" value={q} onChange={v => setQ(String(v))} clearable />
        </div>
        {filters && <div className="lds-picker__filters">{filters}</div>}
        <DataTable<E> label="Employees" rows={rows} columns={cols} noun="employees" checkboxSelection selection={sel} onSelectionChange={ids => {
          // The table only knows the visible rows: keep selections that are filtered out.
          const visible = new Set(rows.map(r => r.id)); setSel([...sel.filter(id => !visible.has(id)), ...ids.map(String)]);
        }} height={25} density="compact" pageSize={false}
          empty={{ title: tab === 'selected' ? 'No employees selected' : 'No employees match', description: tab === 'selected' ? 'Choose employees on the All tab.' : 'Try another name or clear the filters.' }} />
      </div>
    </Modal>
  );
}
