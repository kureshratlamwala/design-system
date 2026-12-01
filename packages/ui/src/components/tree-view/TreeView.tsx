import React from 'react';
import { RichTreeViewPro } from '@mui/x-tree-view-pro/RichTreeViewPro';
import { Icon } from '../icon/Icon';

export interface TreeNode { id: string; label: string; children?: TreeNode[]; disabled?: boolean }
export interface TreeViewProps {
  items: TreeNode[];
  /** Accessible name ("Jobs and cost codes"). */
  label: string;
  /** Selected ids: one for navigation, several with checkboxes. */
  selected?: string[];
  onSelect?: (ids: string[]) => void;
  /** Checkboxes; ticking a parent ticks its children. */
  checkboxes?: boolean;
  /** Open these branches at first. */
  defaultExpanded?: string[];
  /** Drag to reorder and re-parent (Pro); onMove gets the new position. */
  reorderable?: boolean;
  onMove?: (move: { id: string; parentId: string | null; index: number }) => void;
}

const Chevron = (name: 'chevron-right' | 'chevron-down') => function TreeChevron() { return <Icon name={name} size={16} />; };

/** Tree view (MUI X Rich Tree View Pro): hierarchies to browse or pick from (jobs → cost codes, union → locals, settings rail). */
export function TreeView({ items, label, selected, onSelect, checkboxes, defaultExpanded, reorderable, onMove }: TreeViewProps) {
  return (
    // Virtualisation (Pro default) renders the tree role on an inner element and leaves treeitems without a tree parent for assistive
    // tech; our trees are short (jobs, unions), so it is off.
    <RichTreeViewPro className="lds-tree" aria-label={label} items={items} disableVirtualization itemHeight={null} itemChildrenIndentation="0.75rem" isItemDisabled={i => !!(i as TreeNode).disabled}
      defaultExpandedItems={defaultExpanded} selectedItems={selected === undefined ? undefined : (checkboxes ? selected : selected[0] ?? null) as never}
      onSelectedItemsChange={(_, ids) => onSelect?.(ids == null ? [] : Array.isArray(ids) ? ids : [ids])} multiSelect={checkboxes} checkboxSelection={checkboxes}
      selectionPropagation={checkboxes ? { descendants: true, parents: true } : undefined} itemsReordering={reorderable}
      onItemPositionChange={onMove ? p => onMove({ id: p.itemId, parentId: p.newPosition.parentId, index: p.newPosition.index }) : undefined}
      slots={{ expandIcon: Chevron('chevron-right'), collapseIcon: Chevron('chevron-down') }} />
  );
}
