import type { LanguageMeta } from '@/lib/types';

// Language metadata for SQLite.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'sqlite',
  label: 'SQLite',
  tagline: 'A self-contained, serverless, zero-configuration SQL engine.',
  description:
    'Learn SQLite schema design, type affinity, common use cases, and lightweight data management for embedded and mobile applications.',
  category: 'database-sql',
  order: 4,
  color: '#003b57',
  icon: 'Database',
};

export default meta;
