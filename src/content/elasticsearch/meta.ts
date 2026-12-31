import type { LanguageMeta } from '@/lib/types';

// Language metadata for Elasticsearch.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'elasticsearch',
  label: 'Elasticsearch',
  tagline: 'Distributed search and analytics engine with powerful Query DSL.',
  description:
    'Learn Elasticsearch match/term queries, bool queries, aggregations, mappings, and full-text search capabilities.',
  category: 'database-nosql',
  order: 5,
  color: '#fed10a',
  icon: 'Database',
};

export default meta;
