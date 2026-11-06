import type { LanguageMeta } from '@/lib/types';

// Language metadata for InfluxDB.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'influxdb',
  label: 'InfluxDB',
  tagline: 'Purpose-built time-series database for metrics and IoT data.',
  description:
    'Learn InfluxDB time-series queries with InfluxQL and Flux, data modeling, retention policies, and continuous queries.',
  category: 'database-nosql',
  order: 9,
  color: '#22adf6',
  icon: 'Database',
};

export default meta;
