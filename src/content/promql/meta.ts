import type { LanguageMeta } from '@/lib/types';

// Language metadata for PromQL.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'promql',
  label: 'PromQL',
  tagline: 'Prometheus query language for monitoring metrics and alerting.',
  description:
    'Learn PromQL selectors, functions, aggregations, recording rules, and alerting expressions for metrics-based observability.',
  category: 'database-nosql',
  order: 10,
  color: '#e6522c',
  icon: 'Database',
};

export default meta;
