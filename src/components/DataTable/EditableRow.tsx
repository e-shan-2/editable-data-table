import CancelIcon from '@mui/icons-material/Cancel';
import EditIcon from '@mui/icons-material/Edit';
import RedoIcon from '@mui/icons-material/Undo';
import SaveIcon from '@mui/icons-material/Save';
import { Box, IconButton, TextField, Tooltip, Typography } from '@mui/material';
import { GRID_TEMPLATE } from '../../constants/columns';
import { useTable } from '../../context/TableContext';
import type { ColumnDef, EditableColumnId, TableRow } from '../../types/table';

interface EditableRowProps {
  row: TableRow;
  style?: React.CSSProperties;
  rowIndex: number;
}

export function EditableRow({ row, style, rowIndex }: EditableRowProps) {
  const {
    columns,
    dirtyRowIds,
    editingRows,
    startEdit,
    updateDraft,
    saveRow,
    cancelEdit,
    undoRow,
    isEditing,
    getDisplayRow,
  } = useTable();

  const editing = isEditing(row.id);
  const display = getDisplayRow(row);
  const dirty = dirtyRowIds.has(row.id);
  const editState = editingRows.get(row.id);
  const canUndo = (editState?.history.length ?? 0) > 0;

  const renderCell = (col: ColumnDef) => {
    if (col.id === 'actions') {
      return (
        <Box key={col.id} sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
          {editing ? (
            <>
              <Tooltip title="Save row">
                <IconButton
                  size="small"
                  color="primary"
                  onClick={() => saveRow(row.id)}
                  aria-label={`Save changes for ${row.id}`}
                  sx={{ color: '#2563eb' }}
                >
                  <SaveIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Cancel editing">
                <IconButton
                  size="small"
                  onClick={() => cancelEdit(row.id)}
                  aria-label={`Cancel editing ${row.id}`}
                  sx={{ color: '#64748b' }}
                >
                  <CancelIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Undo last change">
                <span>
                  <IconButton
                    size="small"
                    onClick={() => undoRow(row.id)}
                    disabled={!canUndo}
                    aria-label={`Undo last change for ${row.id}`}
                    sx={{ color: '#64748b' }}
                  >
                    <RedoIcon fontSize="small" />
                  </IconButton>
                </span>
              </Tooltip>
            </>
          ) : (
            <Tooltip title="Edit row">
              <IconButton
                size="small"
                onClick={() => startEdit(row.id)}
                aria-label={`Edit ${row.id}`}
                sx={{ color: '#2563eb' }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      );
    }

    if (col.id === 'id') {
      return (
        <Typography
          key={col.id}
          variant="body2"
          noWrap
          sx={{ fontFamily: 'monospace', fontSize: 13, color: '#334155' }}
        >
          {display.id}
        </Typography>
      );
    }

    const field = col.id as EditableColumnId;

    if (editing) {
      return (
        <TextField
          key={col.id}
          size="small"
          fullWidth
          value={display[field]}
          onChange={(e) => updateDraft(row.id, field, e.target.value)}
          type={col.type === 'number' ? 'number' : 'text'}
          slotProps={{
            htmlInput: {
              'aria-label': `${col.label} for ${row.id}`,
              min: col.type === 'number' ? 0 : undefined,
            },
          }}
          sx={{
            minWidth: 0,
            '& .MuiOutlinedInput-root': {
              bgcolor: '#ffffff',
              fontSize: 13,
              borderRadius: 1.5,
            },
          }}
        />
      );
    }

    return (
      <Typography key={col.id} variant="body2" noWrap sx={{ fontSize: 14, color: '#1e293b' }}>
        {col.type === 'number'
          ? Number(display[field]).toLocaleString()
          : String(display[field])}
      </Typography>
    );
  };

  return (
    <Box
      style={style}
      role="row"
      aria-rowindex={rowIndex + 2}
      sx={{
        display: 'grid',
        gridTemplateColumns: GRID_TEMPLATE,
        gap: 1.5,
        alignItems: 'center',
        px: 2,
        py: 1.2,
        borderBottom: '1px solid',
        borderColor: '#edf2ff',
        bgcolor: editing ? '#f0f7ff' : dirty ? '#fff8e6' : '#ffffff',
        '&:hover': { bgcolor: editing ? '#e8f2ff' : '#f8fbff' },
      }}
    >
      {columns.map(renderCell)}
    </Box>
  );
}
