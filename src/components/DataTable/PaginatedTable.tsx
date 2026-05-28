import { Box, Pagination, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { useTable } from '../../context/TableContext';
import { EditableRow } from './EditableRow';

const ROWS_PER_PAGE = 25;

export function PaginatedTable() {
  const { displayRows } = useTable();
  const [page, setPage] = useState(1);
  const [tableHeight, setTableHeight] = useState(520);

  const pageCount = Math.max(1, Math.ceil(displayRows.length / ROWS_PER_PAGE));
  const safePage = Math.min(page, pageCount);

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  useEffect(() => {
    const updateHeight = () => {
      const nextHeight = Math.max(280, Math.min(620, window.innerHeight - 340));
      setTableHeight(nextHeight);
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  const pageRows = useMemo(() => {
    const start = (safePage - 1) * ROWS_PER_PAGE;
    return displayRows.slice(start, start + ROWS_PER_PAGE);
  }, [displayRows, safePage]);

  return (
    <Box
      role="table"
      aria-label="Employee data table (paginated)"
      sx={{ overflow: 'hidden', bgcolor: '#ffffff' }}
    >
      <Box sx={{ maxHeight: tableHeight, overflow: 'auto' }}>
        {pageRows.map((row, i) => (
          <EditableRow
            key={row.id}
            row={row}
            rowIndex={(safePage - 1) * ROWS_PER_PAGE + i}
          />
        ))}
        {pageRows.length === 0 && (
          <Typography sx={{ p: 4, textAlign: 'center' }} color="text.secondary">
            No rows match the current filters.
          </Typography>
        )}
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1, sm: 0 },
          px: 2,
          py: 1.5,
          borderTop: '1px solid',
          borderColor: '#e8eefc',
          bgcolor: '#f8fbff',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Showing {(safePage - 1) * ROWS_PER_PAGE + 1}–
          {Math.min(safePage * ROWS_PER_PAGE, displayRows.length)} of{' '}
          {displayRows.length.toLocaleString()}
        </Typography>
        <Pagination
          count={pageCount}
          page={safePage}
          onChange={(_, p) => setPage(p)}
          color="primary"
          size="small"
          showFirstButton
          showLastButton
        />
      </Box>
    </Box>
  );
}
