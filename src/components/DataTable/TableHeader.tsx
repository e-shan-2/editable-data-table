import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { Box, IconButton, Typography } from '@mui/material';
import { GRID_TEMPLATE } from '../../constants/columns';
import { useTable } from '../../context/TableContext';
import type { EditableColumnId } from '../../types/table';

export function TableHeader() {
  const { columns, sorts, toggleSort } = useTable();

  return (
    <Box
      role="row"
      aria-label="Table header"
      sx={{
        display: 'grid',
        gridTemplateColumns: GRID_TEMPLATE,
        gap: 1.5,
        px: 2,
        py: 1.25,
        bgcolor: '#ffffff',
        color: '#334155',
        position: 'sticky',
        top: 0,
        zIndex: 2,
        borderBottom: '1px solid',
        borderColor: '#e8eefc',
      }}
    >
      {columns.map((col) => {
        if (col.id === 'actions') {
          return (
            <Typography
              key={col.id}
              variant="caption"
              sx={{ fontWeight: 700, letterSpacing: '0.02em', color: '#64748b' }}
            >
              {col.label}
            </Typography>
          );
        }

        const sort = sorts.find((s) => s.columnId === col.id);
        const sortable = col.sortable && col.id !== 'id';

        return (
          <Box
            key={col.id}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
          >
            <Typography
              variant="caption"
              sx={{ fontWeight: 700, letterSpacing: '0.02em', color: '#64748b' }}
              noWrap
            >
              {col.label}
              {sort && (
                <Typography component="span" variant="caption" sx={{ ml: 0.5, color: '#2563eb' }}>
                  ({sorts.indexOf(sort) + 1})
                </Typography>
              )}
            </Typography>
            {sortable && (
              <IconButton
                size="small"
                onClick={() => toggleSort(col.id as EditableColumnId)}
                aria-label={`Sort by ${col.label}${sort ? `, currently ${sort.direction}` : ''}`}
                sx={{ color: '#94a3b8', p: 0.25 }}
              >
                {!sort && <ArrowUpwardIcon sx={{ fontSize: 16, opacity: 0.5 }} />}
                {sort?.direction === 'asc' && <ArrowUpwardIcon sx={{ fontSize: 16 }} />}
                {sort?.direction === 'desc' && <ArrowDownwardIcon sx={{ fontSize: 16 }} />}
              </IconButton>
            )}
          </Box>
        );
      })}
    </Box>
  );
}
