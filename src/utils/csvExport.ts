import type { ColumnDef, TableRow } from '../types/table';

function escapeCsvValue(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportToCsv(
  rows: TableRow[],
  columns: ColumnDef[],
  filename = 'table-export.csv',
): void {
  const dataColumns = columns.filter((c) => c.id !== 'actions');
  const header = dataColumns.map((c) => escapeCsvValue(c.label)).join(',');
  const body = rows
    .map((row) =>
      dataColumns
        .map((col) => escapeCsvValue(row[col.id as keyof TableRow] ?? ''))
        .join(','),
    )
    .join('\n');

  const blob = new Blob([`${header}\n${body}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
