import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { DataTable } from './components/DataTable/DataTable';
import { TableProvider, useTable } from './context/TableContext';
import { useUnsavedChangesWarning } from './hooks/useUnsavedChangesWarning';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1565c0' },
    secondary: { main: '#6a1b9a' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});

function AppContent() {
  const { hasUnsavedChanges } = useTable();
  useUnsavedChangesWarning(hasUnsavedChanges);
  return <DataTable />;
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TableProvider>
        <AppContent />
      </TableProvider>
    </ThemeProvider>
  );
}

export default App;
