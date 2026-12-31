import type { LanguageMeta } from '@/lib/types';

// Language metadata for JavaScript.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'javascript',
  label: 'JavaScript',
  tagline: 'The language of the web — dynamic, event-driven, everywhere.',
  description:
    'Learn JavaScript from fundamentals to advanced async patterns: variables, functions, objects, ES6+, promises, the event loop, and more.',
  category: 'frontend',
  order: 1,
  color: '#f7df1e',
  icon: 'FileCode',
};

export default meta;
