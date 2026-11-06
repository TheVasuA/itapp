import type { LanguageMeta } from '@/lib/types';

// Language metadata for MySQL.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'mysql',
  label: 'MySQL',
  tagline: 'The world\'s most popular open-source relational database.',
  description:
    'Learn MySQL data types, functions, storage engines, AUTO_INCREMENT, JSON support, and performance tuning.',
  category: 'database-sql',
  order: 2,
  color: '#4479a1',
  icon: 'Database',
};

export default meta;
