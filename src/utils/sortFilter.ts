import type {
  EditableColumnId,
  FilterConfig,
  SortConfig,
  TableRow,
} from '../types/table';

function compareValues(
  a: string | number,
  b: string | number,
  direction: 'asc' | 'desc',
): number {
  let result = 0;
  if (typeof a === 'number' && typeof b === 'number') {
    result = a - b;
  } else {
    result = String(a).localeCompare(String(b), undefined, { numeric: true });
  }
  return direction === 'asc' ? result : -result;
}

export function applyFilters(
  rows: TableRow[],
  filters: FilterConfig[],
): TableRow[] {
  if (filters.length === 0) return rows;

  return rows.filter((row) =>
    filters.every((filter) => {
      const raw = row[filter.columnId];
      if (filter.type === 'number') {
        const numFilter = parseFloat(filter.value);
        if (Number.isNaN(numFilter)) return true;
        return Number(raw) === numFilter || String(raw).includes(filter.value);
      }
      return String(raw).toLowerCase().includes(filter.value.toLowerCase());
    }),
  );
}

export function applySorts(
  rows: TableRow[],
  sorts: SortConfig[],
): TableRow[] {
  if (sorts.length === 0) return rows;

  return [...rows].sort((a, b) => {
    for (const sort of sorts) {
      const col = sort.columnId as EditableColumnId;
      const cmp = compareValues(a[col], b[col], sort.direction);
      if (cmp !== 0) return cmp;
    }
    return 0;
  });
}

export function processRows(
  rows: TableRow[],
  filters: FilterConfig[],
  sorts: SortConfig[],
): TableRow[] {
  return applySorts(applyFilters(rows, filters), sorts);
}
