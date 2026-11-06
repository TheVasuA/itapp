import type { LanguageMeta } from '@/lib/types';

// Language metadata for GraphQL.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'graphql',
  label: 'GraphQL',
  tagline: 'A query language for APIs — ask for exactly what you need.',
  description:
    'Learn GraphQL queries, mutations, subscriptions, schema/types, resolvers, fragments, and API design patterns.',
  category: 'database-nosql',
  order: 7,
  color: '#e10098',
  icon: 'Database',
};

export default meta;
