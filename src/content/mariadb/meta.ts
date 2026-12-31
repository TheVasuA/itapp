import type { LanguageMeta } from '@/lib/types';

// Language metadata for MariaDB.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'mariadb',
  label: 'MariaDB',
  tagline: 'MySQL-compatible fork with enhanced features and storage engines.',
  description:
    'Learn MariaDB dialect differences from MySQL, unique storage engines, sequences, system-versioned tables, and extended SQL features.',
  category: 'database-sql',
  order: 7,
  color: '#003545',
  icon: 'Database',
};

export default meta;
