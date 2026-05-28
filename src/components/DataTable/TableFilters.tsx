import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { Box, Button, TextField } from '@mui/material';
import { useTable } from '../../context/TableContext';
import type { EditableColumnId } from '../../types/table';

export function TableFilters() {
  const { columns, filters, setFilter, clearFilters } = useTable();
  const filterableColumns = columns.filter((col) => col.filterable);

  const getFilterValue = (columnId: EditableColumnId) =>
    filters.find((f) => f.columnId === columnId)?.value ?? '';

  return (
    <Box
      sx={{
        mb: 1.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 1,
        flexWrap: 'wrap',
      }}
    >
      <Box
        role="group"
        aria-label="Column filters"
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1,
          alignItems: 'center',
          width: '100%',
        }}
      >
        {filterableColumns.map((col) => {
          const colId = col.id as EditableColumnId;
          return (
            <TextField
              key={col.id}
              size="small"
              placeholder={`Filter ${col.label}`}
              value={getFilterValue(colId)}
              onChange={(e) => setFilter(colId, e.target.value)}
              type={col.type === 'number' ? 'number' : 'text'}
              slotProps={{
                htmlInput: { 'aria-label': `Filter by ${col.label}` },
              }}
              sx={{
                minWidth: { xs: 130, sm: 150 },
                flex: { xs: '1 1 140px', sm: '0 1 auto' },
                '& .MuiOutlinedInput-root': {
                  bgcolor: '#ffffff',
                  fontSize: 12,
                  borderRadius: 1.5,
                  height: 36,
                },
              }}
            />
          );
        })}
        <Button
          size="small"
          variant="outlined"
          startIcon={<FilterAltOffIcon />}
          onClick={clearFilters}
          disabled={filters.length === 0}
          aria-label="Clear all filters"
          sx={{
            borderColor: '#c9dafc',
            color: '#2563eb',
            height: 36,
            justifyContent: 'center',
            textTransform: 'none',
            fontWeight: 600,
            bgcolor: '#ffffff',
            px: 1.5,
            flexShrink: 0,
          }}
        >
          Clear all
        </Button>
      </Box>
    </Box>
  );
}
