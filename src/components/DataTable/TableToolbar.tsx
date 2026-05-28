import DownloadIcon from '@mui/icons-material/Download';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import {
  Alert,
  Box,
  Button,
  Chip,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { useTable } from '../../context/TableContext';
import { exportToCsv } from '../../utils/csvExport';

export function TableToolbar() {
  const {
    columns,
    displayRows,
    rows,
    viewMode,
    setViewMode,
    hasUnsavedChanges,
    dirtyRowIds,
    filters,
    sorts,
  } = useTable();

  return (
    <Box sx={{ mb: 2 }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 600 }}>
            Employee Data Table
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {displayRows.length.toLocaleString()} of {rows.length.toLocaleString()} rows
            {filters.length > 0 && ` · ${filters.length} filter(s)`}
            {sorts.length > 0 && ` · ${sorts.length} sort(s)`}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_, v) => v && setViewMode(v)}
            size="small"
            aria-label="View mode"
          >
            <ToggleButton value="virtual" aria-label="Virtual scrolling">
              <ViewModuleIcon sx={{ mr: 0.5, fontSize: 18 }} />
              Virtual
            </ToggleButton>
            <ToggleButton value="pagination" aria-label="Pagination">
              <ViewListIcon sx={{ mr: 0.5, fontSize: 18 }} />
              Paginated
            </ToggleButton>
          </ToggleButtonGroup>

          <Button
            variant="outlined"
            size="small"
            startIcon={<DownloadIcon />}
            onClick={() => exportToCsv(displayRows, columns)}
          >
            Export CSV
          </Button>
        </Box>
      </Box>

      {hasUnsavedChanges && (
        <Alert
          severity="warning"
          icon={<WarningAmberIcon />}
          sx={{ mb: 2 }}
          role="status"
        >
          {dirtyRowIds.size} row(s) have unsaved changes. Leaving the page will prompt you to
          confirm.
        </Alert>
      )}

      {sorts.length > 0 && (
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
          {sorts.map((s, i) => (
            <Chip
              key={s.columnId}
              size="small"
              label={`${i + 1}. ${s.columnId} (${s.direction})`}
              color="primary"
              variant="outlined"
            />
          ))}
        </Box>
      )}
    </Box>
  );
}
