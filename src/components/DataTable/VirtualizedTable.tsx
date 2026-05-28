import { Box } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { List, type RowComponentProps } from 'react-window';
import { useTable } from '../../context/TableContext';
import type { TableRow } from '../../types/table';
import { EditableRow } from './EditableRow';

const ROW_HEIGHT = 56;
const DEFAULT_TABLE_HEIGHT = 520;

interface RowData {
  rows: TableRow[];
}

function VirtualRow({
  index,
  style,
  rows,
}: RowComponentProps<RowData>) {
  const row = rows[index];
  if (!row) return null;
  return <EditableRow row={row} style={style} rowIndex={index} />;
}

export function VirtualizedTable() {
  const { displayRows } = useTable();
  const [tableHeight, setTableHeight] = useState(DEFAULT_TABLE_HEIGHT);

  const rowProps = useMemo(() => ({ rows: displayRows }), [displayRows]);

  useEffect(() => {
    const updateHeight = () => {
      const nextHeight = Math.max(280, Math.min(620, window.innerHeight - 300));
      setTableHeight(nextHeight);
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  return (
    <Box
      role="table"
      aria-label="Employee data table"
      aria-rowcount={displayRows.length + 1}
      sx={{ overflow: 'hidden', bgcolor: '#ffffff', width: '100%' }}
    >
      <List<RowData>
        rowCount={displayRows.length}
        rowHeight={ROW_HEIGHT}
        rowComponent={VirtualRow}
        rowProps={rowProps}
        style={{ height: tableHeight, width: '100%' }}
        overscanCount={8}
      />
    </Box>
  );
}
