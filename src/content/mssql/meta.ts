import type { LanguageMeta } from '@/lib/types';

// Language metadata for Microsoft SQL Server (T-SQL).

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'mssql',
  label: 'MS SQL Server',
  tagline: 'Enterprise relational database with T-SQL procedural extensions.',
  description:
    'Learn T-SQL variables, control-of-flow, stored procedures, functions, CTEs, MERGE, and enterprise database features in Microsoft SQL Server.',
  category: 'database-sql',
  order: 5,
  color: '#cc2927',
  icon: 'Database',
};

export default meta;
