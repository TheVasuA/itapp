import type { LanguageMeta } from '@/lib/types';

// Language metadata for Oracle PL/SQL.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'oracle',
  label: 'Oracle PL/SQL',
  tagline: 'Procedural SQL for Oracle — blocks, cursors, packages, and triggers.',
  description:
    'Learn Oracle PL/SQL blocks, cursors, stored procedures, packages, triggers, sequences, and enterprise database programming.',
  category: 'database-sql',
  order: 6,
  color: '#f80000',
  icon: 'Database',
};

export default meta;
