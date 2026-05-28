import type { TableRow } from '../types/table';

const FIRST_NAMES = [
  'Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Jamie', 'Quinn',
  'Avery', 'Blake', 'Cameron', 'Dakota', 'Emery', 'Finley', 'Harper',
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Anderson', 'Taylor', 'Thomas',
];

const DEPARTMENTS = [
  'Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Support',
];

function pick<T>(arr: T[], index: number): T {
  return arr[index % arr.length];
}

export function generateTableData(count: number): TableRow[] {
  return Array.from({ length: count }, (_, i) => {
    const first = pick(FIRST_NAMES, i);
    const last = pick(LAST_NAMES, i * 3);
    const dept = pick(DEPARTMENTS, i * 7);
    return {
      id: `EMP-${String(i + 1).padStart(5, '0')}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@example.com`,
      department: dept,
      salary: 45000 + (i % 120) * 1250 + (i % 17) * 100,
      quantity: (i % 50) + 1,
    };
  });
}
