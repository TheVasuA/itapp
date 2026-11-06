import type { LanguageMeta } from '@/lib/types';

// Language metadata for Python.

/** @type {import('@/lib/content').LanguageMeta} */
const meta: LanguageMeta = {
  key: 'python',
  label: 'Python',
  tagline: 'Readable, batteries-included — great for data, scripting, and more.',
  description:
    'Learn Python from fundamentals to advanced features: data structures, comprehensions, functions, decorators, generators, OOP, and concurrency.',
  category: 'data',
  order: 1,
  color: '#3776ab',
  icon: 'FileCode',
};

export default meta;
