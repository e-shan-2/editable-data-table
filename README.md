# Advanced Editable Data Table

A high-performance, editable data table built with **React**, **TypeScript**, **Vite**, and **Material UI**. Handles 10,000+ rows with virtual scrolling, inline editing, multi-column sorting, filtering, and CSV export.

## Setup

### Prerequisites

- Node.js 18+
- npm 9+

### Install & run

```bash
cd editable-data-table
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build for production

```bash
npm run build
npm run preview
```

## Features

| Feature | Description |
|---------|-------------|
| **Inline editing** | Edit text (name, email, department) and numeric (salary, quantity) fields per row |
| **Row actions** | Save, cancel, and undo (step-by-step) while editing |
| **Virtual scrolling** | `react-window` renders only visible rows (~8 overscan) for 10k+ rows |
| **Pagination mode** | Fallback view with 25 rows per page |
| **Multi-column sort** | Click column headers: asc → desc → remove; order shown as (1), (2)… |
| **Filtering** | Text contains / numeric match per column; clear all filters |
| **CSV export** | Exports currently filtered & sorted rows |
| **Unsaved changes** | Browser `beforeunload` prompt when any row has pending edits |
| **State management** | React Context (`TableProvider`) for table data and edit state |

## Approach & decisions

### Performance (10,000+ rows)

- **Virtual scrolling** (`react-window` v2 `List`) is the default: only ~15–20 DOM rows exist at once regardless of dataset size.
- **Memoized pipeline**: `processRows()` (filter → sort) runs in `useMemo` so edits and UI updates do not re-scan 10k rows unnecessarily.
- **Pagination fallback** for users who prefer traditional paging or accessibility testing without scroll containers.

### Editing model

- Each row has an **edit session** in context: `draft`, `original`, and `history[]`.
- Field changes push the previous draft onto history (max 20 steps) for **undo**.
- **Save** commits draft to the main `rows` array; **cancel** discards the session.
- Rows with unsaved drafts are highlighted (warning background).

### Layout

- CSS Grid with a shared `GRID_TEMPLATE` keeps header, filters, and rows column-aligned (semantic table tags are awkward with virtual lists).
- MUI components provide consistent styling, focus states, and ARIA labels on interactive controls.

### Sorting

- Multi-sort: each column cycles `asc` → `desc` → off. Sort priority follows click order (chip labels in toolbar).

### Filtering

- Text columns: case-insensitive substring match.
- Numeric columns: exact match if filter parses as number; otherwise substring on string representation.

## Project structure

```
src/
├── components/DataTable/   # UI: toolbar, header, filters, rows, virtual/paginated views
├── context/TableContext.tsx # Central state (rows, edits, sort, filter, view mode)
├── hooks/                  # beforeunload warning
├── utils/                  # data generation, sort/filter, CSV export
├── types/                  # TypeScript interfaces
└── constants/              # Column definitions
```

## Known limitations

- **Undo** applies only during an active edit session (per-field history), not across saved commits.
- **Virtual + horizontal scroll**: very narrow viewports may clip wide columns; pagination mode scrolls the row block instead.
- **Filter on 10k rows** re-processes the full dataset on each keystroke (acceptable for demo; production might debounce or index).
- **No backend**: all data is generated in-memory on load.
- **ID column** is read-only and not sortable/filterable by design.

## Tech stack

- React 19 + TypeScript
- Vite 8
- Material UI 9
- react-window 2

## License

MIT
