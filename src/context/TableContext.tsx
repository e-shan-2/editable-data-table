import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ROW_COUNT, TABLE_COLUMNS } from '../constants/columns';
import type {
  EditableColumnId,
  FilterConfig,
  RowEditState,
  SortConfig,
  SortDirection,
  TableRow,
  ViewMode,
} from '../types/table';
import { generateTableData } from '../utils/dataGenerator';
import { processRows } from '../utils/sortFilter';

interface TableContextValue {
  columns: typeof TABLE_COLUMNS;
  rows: TableRow[];
  displayRows: TableRow[];
  sorts: SortConfig[];
  filters: FilterConfig[];
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  editingRows: Map<string, RowEditState>;
  dirtyRowIds: Set<string>;
  hasUnsavedChanges: boolean;
  toggleSort: (columnId: EditableColumnId) => void;
  setFilter: (columnId: EditableColumnId, value: string) => void;
  clearFilters: () => void;
  startEdit: (rowId: string) => void;
  updateDraft: (rowId: string, field: EditableColumnId, value: string | number) => void;
  saveRow: (rowId: string) => void;
  cancelEdit: (rowId: string) => void;
  undoRow: (rowId: string) => void;
  isEditing: (rowId: string) => boolean;
  getDisplayRow: (row: TableRow) => TableRow;
}

const TableContext = createContext<TableContextValue | null>(null);

export function TableProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState<TableRow[]>(() => generateTableData(ROW_COUNT));
  const [sorts, setSorts] = useState<SortConfig[]>([]);
  const [filters, setFilters] = useState<FilterConfig[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('virtual');
  const [editingRows, setEditingRows] = useState<Map<string, RowEditState>>(new Map());
  const [dirtyRowIds, setDirtyRowIds] = useState<Set<string>>(new Set());

  const displayRows = useMemo(
    () => processRows(rows, filters, sorts),
    [rows, filters, sorts],
  );

  const hasUnsavedChanges = dirtyRowIds.size > 0;

  const toggleSort = useCallback((columnId: EditableColumnId) => {
    setSorts((prev) => {
      const existing = prev.find((s) => s.columnId === columnId);
      if (!existing) {
        return [...prev, { columnId, direction: 'asc' }];
      }
      if (existing.direction === 'asc') {
        return prev.map((s) =>
          s.columnId === columnId ? { ...s, direction: 'desc' as SortDirection } : s,
        );
      }
      return prev.filter((s) => s.columnId !== columnId);
    });
  }, []);

  const setFilter = useCallback((columnId: EditableColumnId, value: string) => {
    setFilters((prev) => {
      const column = TABLE_COLUMNS.find((c) => c.id === columnId);
      const type = column?.type === 'number' ? 'number' : 'text';
      const without = prev.filter((f) => f.columnId !== columnId);
      if (!value.trim()) return without;
      return [...without, { columnId, value: value.trim(), type }];
    });
  }, []);

  const clearFilters = useCallback(() => setFilters([]), []);

  const startEdit = useCallback(
    (rowId: string) => {
      const row = rows.find((r) => r.id === rowId);
      if (!row) return;
      setEditingRows((prev) => {
        const next = new Map(prev);
        next.set(rowId, { draft: { ...row }, original: { ...row }, history: [] });
        return next;
      });
    },
    [rows],
  );

  const saveRow = useCallback((rowId: string) => {
    setEditingRows((prev) => {
      const state = prev.get(rowId);
      if (!state) return prev;
      setRows((all) =>
        all.map((r) => (r.id === rowId ? { ...state.draft } : r)),
      );
      const next = new Map(prev);
      next.delete(rowId);
      return next;
    });
    setDirtyRowIds((prev) => {
      const next = new Set(prev);
      next.delete(rowId);
      return next;
    });
  }, []);

  const cancelEdit = useCallback((rowId: string) => {
    setEditingRows((prev) => {
      const next = new Map(prev);
      next.delete(rowId);
      return next;
    });
    setDirtyRowIds((prev) => {
      const next = new Set(prev);
      next.delete(rowId);
      return next;
    });
  }, []);

  const undoRow = useCallback((rowId: string) => {
    setEditingRows((prev) => {
      const state = prev.get(rowId);
      if (!state || state.history.length === 0) return prev;
      const previous = state.history[state.history.length - 1];
      const next = new Map(prev);
      next.set(rowId, {
        ...state,
        draft: { ...previous },
        history: state.history.slice(0, -1),
      });
      return next;
    });
  }, []);

  const updateDraftWithHistory = useCallback(
    (rowId: string, field: EditableColumnId, value: string | number) => {
      setEditingRows((prev) => {
        const state = prev.get(rowId);
        if (!state) return prev;
        const next = new Map(prev);
        const history = [...state.history, { ...state.draft }];
        const parsed =
          field === 'salary' || field === 'quantity'
            ? Number(value) || 0
            : value;
        next.set(rowId, {
          ...state,
          history: history.slice(-20),
          draft: { ...state.draft, [field]: parsed },
        });
        return next;
      });
      setDirtyRowIds((prev) => new Set(prev).add(rowId));
    },
    [],
  );

  const isEditing = useCallback(
    (rowId: string) => editingRows.has(rowId),
    [editingRows],
  );

  const getDisplayRow = useCallback(
    (row: TableRow): TableRow => {
      const edit = editingRows.get(row.id);
      return edit ? edit.draft : row;
    },
    [editingRows],
  );

  const value = useMemo<TableContextValue>(
    () => ({
      columns: TABLE_COLUMNS,
      rows,
      displayRows,
      sorts,
      filters,
      viewMode,
      setViewMode,
      editingRows,
      dirtyRowIds,
      hasUnsavedChanges,
      toggleSort,
      setFilter,
      clearFilters,
      startEdit,
      updateDraft: updateDraftWithHistory,
      saveRow,
      cancelEdit,
      undoRow,
      isEditing,
      getDisplayRow,
    }),
    [
      rows,
      displayRows,
      sorts,
      filters,
      viewMode,
      editingRows,
      dirtyRowIds,
      hasUnsavedChanges,
      toggleSort,
      setFilter,
      clearFilters,
      startEdit,
      updateDraftWithHistory,
      saveRow,
      cancelEdit,
      undoRow,
      isEditing,
      getDisplayRow,
    ],
  );

  return (
    <TableContext.Provider value={value}>{children}</TableContext.Provider>
  );
}

export function useTable(): TableContextValue {
  const ctx = useContext(TableContext);
  if (!ctx) throw new Error('useTable must be used within TableProvider');
  return ctx;
}
