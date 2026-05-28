import type { ColumnDef } from '../types/table';

export const TABLE_COLUMNS: ColumnDef[] = [
  { id: 'id', label: 'ID', type: 'text', width: '120px', sortable: false, filterable: false },
  { id: 'name', label: 'Name', type: 'text', width: '1fr', sortable: true, filterable: true },
  { id: 'email', label: 'Email', type: 'text', width: '1.4fr', sortable: true, filterable: true },
  { id: 'department', label: 'Department', type: 'text', width: '1fr', sortable: true, filterable: true },
  { id: 'salary', label: 'Salary', type: 'number', width: '110px', sortable: true, filterable: true },
  { id: 'quantity', label: 'Quantity', type: 'number', width: '100px', sortable: true, filterable: true },
  { id: 'actions', label: 'Actions', type: 'actions', width: '200px', sortable: false, filterable: false },
];

export const GRID_TEMPLATE = TABLE_COLUMNS.map((c) => c.width).join(' ');

export const ROW_COUNT = 10_000;
