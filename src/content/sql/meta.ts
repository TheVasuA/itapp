import type { LanguageMeta } from '@/lib/types';

// Language metadata for Standard SQL.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'sql',
  label: 'Standard SQL',
  tagline: 'The universal language for relational data — DDL, DML, joins, and window functions.',
  description:
    'Learn Standard SQL from basics to advanced: DDL/DML/DQL/DCL/TCL, joins, subqueries, set operations, window functions, CTEs, recursive queries, indexes, constraints, normalization, and transactions.',
  category: 'database-sql',
  order: 1,
  color: '#336791',
  icon: 'Database',
};

export default meta;
