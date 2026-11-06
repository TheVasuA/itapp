import type { LanguageMeta } from '@/lib/types';

// Language metadata for MongoDB (MQL).

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'mongodb',
  label: 'MongoDB',
  tagline: 'Document database with flexible schemas and a powerful query language.',
  description:
    'Learn MongoDB CRUD operations, query operators, aggregation pipeline, indexing strategies, and document modeling patterns.',
  category: 'database-nosql',
  order: 1,
  color: '#47a248',
  icon: 'Database',
};

export default meta;
