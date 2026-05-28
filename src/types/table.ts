export interface TableRow {
  id: string;
  name: string;
  email: string;
  department: string;
  salary: number;
  quantity: number;
}

export type EditableColumnId = keyof Omit<TableRow, 'id'>;

export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  columnId: EditableColumnId;
  direction: SortDirection;
}

export interface FilterConfig {
  columnId: EditableColumnId;
  value: string;
  type: 'text' | 'number';
}

export interface ColumnDef {
  id: EditableColumnId | 'id' | 'actions';
  label: string;
  type: 'text' | 'number' | 'actions';
  width: string;
  sortable: boolean;
  filterable: boolean;
}

export type ViewMode = 'virtual' | 'pagination';

export interface RowEditState {
  draft: TableRow;
  original: TableRow;
  history: TableRow[];
}
