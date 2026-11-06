import type { LanguageMeta } from '@/lib/types';

// Language metadata for SPARQL.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'sparql',
  label: 'SPARQL',
  tagline: 'The query language for RDF and linked data on the semantic web.',
  description:
    'Learn SPARQL RDF triples, prefixes, SELECT/CONSTRUCT queries, OPTIONAL patterns, and federated queries for linked data.',
  category: 'database-nosql',
  order: 8,
  color: '#0c479d',
  icon: 'Database',
};

export default meta;
