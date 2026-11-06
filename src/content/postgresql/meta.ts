import type { LanguageMeta } from '@/lib/types';

// Language metadata for PostgreSQL.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'postgresql',
  label: 'PostgreSQL',
  tagline: 'The world\'s most advanced open-source relational database.',
  description:
    'Learn PostgreSQL data types, CTEs, window functions, JSONB, arrays, extensions, and PL/pgSQL procedural programming.',
  category: 'database-sql',
  order: 3,
  color: '#336791',
  icon: 'Database',
};

export default meta;
