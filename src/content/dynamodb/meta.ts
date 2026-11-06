import type { LanguageMeta } from '@/lib/types';

// Language metadata for DynamoDB (PartiQL).

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'dynamodb',
  label: 'DynamoDB',
  tagline: 'AWS serverless key-value and document database with PartiQL support.',
  description:
    'Learn DynamoDB key conditions, expressions, PartiQL queries, single-table design, and serverless data patterns.',
  category: 'database-nosql',
  order: 6,
  color: '#4053d6',
  icon: 'Database',
};

export default meta;
