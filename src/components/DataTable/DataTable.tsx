import { Box, Paper } from '@mui/material';
import { useTable } from '@/context/TableContext';
import { PaginatedTable } from '@/components/DataTable/PaginatedTable';
import { TableFilters } from '@/components/DataTable/TableFilters';
import { TableHeader } from '@/components/DataTable/TableHeader';
import { TableToolbar } from '@/components/DataTable/TableToolbar';
import { VirtualizedTable } from '@/components/DataTable/VirtualizedTable';

export function DataTable() {
  const { viewMode } = useTable();

  return (
    <Box
      component="main"
      sx={{
        maxWidth: 1400,
        mx: 'auto',
        p: { xs: 1, sm: 2, md: 3 },
        width: '100%',
      }}
    >
      <TableToolbar />
      <TableFilters />
      <Paper
        elevation={0}
        sx={{
          overflow: 'hidden',
          border: '1px solid',
          borderColor: '#dbe7ff',
          borderRadius: 2,
          bgcolor: '#ffffff',
          width: '100%',
        }}
      >
        <TableHeader />
        {viewMode === 'virtual' ? <VirtualizedTable /> : <PaginatedTable />}
      </Paper>
    </Box>
  );
}
