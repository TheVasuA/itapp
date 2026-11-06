import type { LanguageMeta } from '@/lib/types';

// Language metadata for Cassandra (CQL).

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'cassandra',
  label: 'Cassandra CQL',
  tagline: 'Distributed wide-column store built for massive scale and high availability.',
  description:
    'Learn Cassandra CQL keyspaces, tables, partition keys, clustering columns, queries, and data modeling for distributed systems.',
  category: 'database-nosql',
  order: 3,
  color: '#1287b1',
  icon: 'Database',
};

export default meta;
