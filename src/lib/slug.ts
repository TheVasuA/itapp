// Slug helpers — convert between a URL path array (Next.js catch-all `[...slug]`)
// and the slug chain stored on ConceptNodes.
//
// A concept's address is the ordered list of `slug` segments from the first
// routable ancestor down to the node itself. These helpers normalize that
// representation so routing and the Content Access Layer agree on shape.
//
// All functions are pure and synchronous.

/**
 * Normalize a single slug segment: lowercase, spaces/underscores to dashes,
 * strip anything that isn't url-safe, collapse repeated dashes.
 */
export function slugify(input: string): string {
  return String(input)
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Turn a slug array into a single path string, e.g. ['a','b'] -> 'a/b'.
 * Empty or nullish input yields an empty string.
 */
export function slugArrayToPath(slugArray: string[] | null | undefined): string {
  return (slugArray || []).filter(Boolean).join('/');
}

/**
 * Turn a path string into a slug array, e.g. 'a/b' -> ['a','b']. Empty/blank
 * input yields an empty array. Leading/trailing slashes are stripped.
 */
export function pathToSlugArray(path: string | null | undefined): string[] {
  if (!path) return [];
  return String(path)
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Build a full route path from a language key and slug array.
 * e.g. buildRoutePath('javascript', ['basics', 'variables']) -> '/javascript/basics/variables'
 *      buildRoutePath('python', []) -> '/python'
 *      buildRoutePath('python') -> '/python'
 */
export function buildRoutePath(language: string, slugArray?: string[]): string {
  const base = `/${language}`;
  if (!slugArray || slugArray.length === 0) return base;
  return `${base}/${slugArrayToPath(slugArray)}`;
}

/**
 * Build a stable, unique route key for a concept page (without leading slash).
 * Useful as a cache key or Map key for content lookups.
 */
export function routeKey(language: string, slugArray: string[]): string {
  return `${language}/${slugArrayToPath(slugArray)}`;
}

/**
 * Validate that a single slug segment is well-formed: non-empty, lowercase,
 * contains only [a-z0-9-], does not start or end with a dash.
 */
export function isValidSlug(slug: unknown): slug is string {
  if (!slug || typeof slug !== 'string') return false;
  return /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(slug);
}

/**
 * Validate that every segment in a slug array is well-formed.
 * An empty array is considered valid (represents the language root).
 */
export function isValidSlugArray(slugArray: unknown): slugArray is string[] {
  if (!Array.isArray(slugArray)) return false;
  return slugArray.every(isValidSlug);
}
