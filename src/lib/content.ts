// Content Access Layer — pure, synchronous traversal of the content registry.
//
// Single source of truth for: listing languages, resolving slug paths to
// concept nodes, building ancestor chains for breadcrumbs, enumerating every
// routable path for `generateStaticParams`, and grouping languages by category.
//
// No network or filesystem access — content is static JS, so every function is
// safe to call at build and render time. Derived structures are memoized.

import registry, { CATEGORIES, CATEGORY_KEYS } from '@/content';
import type {
  Category,
  ConceptNode,
  LanguageMeta,
  NavNode,
} from '@/lib/types';

/** Memoized synthesized language roots. */
const treeCache = new Map<string, ConceptNode>();

/**
 * Synthesize the root ConceptNode for a language. The root is the breadcrumb
 * anchor: its children are the language's top-level topic nodes.
 */
function buildLanguageRoot(language: string): ConceptNode | null {
  const entry = registry[language];
  if (!entry) return null;
  return {
    id: language,
    title: entry.meta.label,
    level: 0,
    slug: undefined,
    concepts: [],
    children: entry.topics || [],
  };
}

/** Registered language keys (registration order). */
export function getLanguages(): string[] {
  return Object.keys(registry);
}

export function getLanguageMeta(language: string): LanguageMeta | null {
  const entry = registry[language];
  return entry ? entry.meta : null;
}

/** Ordered category descriptors for home-page section headings. */
export function getCategories(): Category[] {
  return [...CATEGORIES].sort((a, b) => a.order - b.order);
}

/**
 * Group every registered language by category.
 * - Only non-empty categories appear as keys.
 * - Each list is sorted by the language's `order` field.
 * - The union of all lists equals getLanguages(); lists are disjoint.
 */
export function getLanguagesByCategory(): Record<string, LanguageMeta[]> {
  const groups: Record<string, LanguageMeta[]> = {};
  for (const key of getLanguages()) {
    const meta = getLanguageMeta(key);
    if (!meta) continue;
    if (!groups[meta.category]) groups[meta.category] = [];
    groups[meta.category].push(meta);
  }
  for (const cat of Object.keys(groups)) {
    groups[cat].sort((a, b) => a.order - b.order);
  }
  return groups;
}

/** Root topic tree (synthesized root node) for a language. */
export function getLanguageTree(language: string): ConceptNode | null {
  if (treeCache.has(language)) return treeCache.get(language) as ConceptNode;
  const root = buildLanguageRoot(language);
  if (root) treeCache.set(language, root);
  return root;
}

/**
 * Resolve a slug array to the ConceptNode whose slug chain equals slugArray.
 * Returns null for an empty slug array or any unmatched segment.
 */
export function getConcept(
  language: string,
  slugArray: string[]
): ConceptNode | null {
  const root = getLanguageTree(language);
  if (!root || !Array.isArray(slugArray) || slugArray.length === 0) return null;

  let current = root;
  for (const segment of slugArray) {
    const next = (current.children || []).find(
      (child) => child.slug === segment
    );
    if (!next) return null;
    current = next;
  }
  return current;
}

/**
 * Ordered ancestor chain root -> addressed node. First element is the language
 * root, last is the addressed node. Returns [] for an unresolvable path.
 */
export function getAncestors(
  language: string,
  slugArray: string[]
): ConceptNode[] {
  const root = getLanguageTree(language);
  if (!root || !Array.isArray(slugArray) || slugArray.length === 0) return [];

  const chain: ConceptNode[] = [root];
  let current = root;
  for (const segment of slugArray) {
    const next = (current.children || []).find(
      (child) => child.slug === segment
    );
    if (!next) return [];
    chain.push(next);
    current = next;
  }
  return chain;
}

/**
 * A node is a real content page when it has a slug AND at least one concept.
 * Section/grouping nodes (slug but empty `concepts`, only children) are not
 * standalone pages — they act as headers in the sidebar and are skipped when
 * enumerating routes so no empty "Select a topic…" pages are generated.
 */
export function isContentNode(node: ConceptNode | null | undefined): boolean {
  return Boolean(
    node && node.slug && Array.isArray(node.concepts) && node.concepts.length > 0
  );
}

/**
 * Enumerate one entry per routable page across all languages. A node is
 * routable when it has a slug AND either its own concepts OR child topics — so
 * section nodes render a real section-index page (never an empty page, never a
 * redirect). Slugged nodes that are truly empty (no concepts and no children)
 * are excluded.
 */
export function getAllConceptPaths(): Array<{ language: string; slug: string[] }> {
  const paths: Array<{ language: string; slug: string[] }> = [];

  for (const language of getLanguages()) {
    const root = getLanguageTree(language);
    if (!root) continue;

    const walk = (nodes: ConceptNode[] | undefined, prefix: string[]) => {
      for (const node of nodes || []) {
        const slugChain = node.slug ? [...prefix, node.slug] : prefix;
        const hasChildren = Boolean(node.children && node.children.length > 0);
        // Routable if it has a slug and something to show (concepts or children).
        if (node.slug && (isContentNode(node) || hasChildren)) {
          paths.push({ language, slug: slugChain });
        }
        if (hasChildren) {
          walk(node.children, slugChain);
        }
      }
    };

    walk(root.children, []);
  }

  return paths;
}

/**
 * The slug path of the first content topic in a language (depth-first order),
 * used to default-select the first topic on a language landing page.
 */
export function getFirstConceptPath(language: string): string[] | null {
  const root = getLanguageTree(language);
  if (!root) return null;

  let found: string[] | null = null;
  const walk = (nodes: ConceptNode[] | undefined, prefix: string[]) => {
    for (const node of nodes || []) {
      if (found) return;
      const chain = node.slug ? [...prefix, node.slug] : prefix;
      if (isContentNode(node)) {
        found = chain;
        return;
      }
      if (node.children && node.children.length) walk(node.children, chain);
    }
  };
  walk(root.children, []);
  return found;
}

/**
 * Produce a lightweight, serializable navigation tree (id/title/slug/children
 * only) for a language — safe to pass from a server page into the client
 * Sidebar without shipping concept bodies to the browser.
 */
export function getNavTree(language: string): NavNode[] {
  const root = getLanguageTree(language);
  if (!root) return [];
  const map = (node: ConceptNode): NavNode => ({
    id: node.id,
    title: node.title,
    slug: node.slug,
    // Whether this node is a real content page (vs a section header).
    hasContent: isContentNode(node),
    children: (node.children || []).map(map),
  });
  return (root.children || []).map(map);
}

/**
 * Zero-based ordinal of a routable node within a language, counting routable
 * nodes in depth-first order (the same order the sidebar renders). Returns -1
 * if the slug does not resolve to a routable node. Used by the content gate to
 * decide whether a topic falls beyond the free limit.
 */
export function getTopicOrdinal(language: string, slugArray: string[]): number {
  const root = getLanguageTree(language);
  if (!root || !Array.isArray(slugArray) || slugArray.length === 0) return -1;
  const target = slugArray.join('/');

  let index = 0;
  let found = -1;

  const walk = (nodes: ConceptNode[] | undefined, prefix: string[]) => {
    for (const node of nodes || []) {
      const chain = node.slug ? [...prefix, node.slug] : prefix;
      // Only content pages count toward the ordinal (matches the routable set).
      if (isContentNode(node)) {
        if (found === -1 && chain.join('/') === target) found = index;
        index += 1;
      }
      if (node.children && node.children.length) walk(node.children, chain);
      if (found !== -1) return;
    }
  };
  walk(root.children, []);
  return found;
}

/**
 * The previous and next routable topics relative to the given slug, in the
 * same depth-first order the sidebar renders. Either side is null at the ends.
 */
export function getAdjacentTopics(
  language: string,
  slugArray: string[]
): {
  prev: { title: string; slug: string[] } | null;
  next: { title: string; slug: string[] } | null;
} {
  const root = getLanguageTree(language);
  const empty = { prev: null, next: null };
  if (!root || !Array.isArray(slugArray) || slugArray.length === 0) return empty;
  const target = slugArray.join('/');

  const ordered: Array<{ title: string; slug: string[] }> = [];
  const walk = (nodes: ConceptNode[] | undefined, prefix: string[]) => {
    for (const node of nodes || []) {
      const chain = node.slug ? [...prefix, node.slug] : prefix;
      // Only content pages participate in prev/next navigation.
      if (isContentNode(node)) ordered.push({ title: node.title, slug: chain });
      if (node.children && node.children.length) walk(node.children, chain);
    }
  };
  walk(root.children, []);

  const idx = ordered.findIndex((t) => t.slug.join('/') === target);
  if (idx === -1) return empty;
  return {
    prev: idx > 0 ? ordered[idx - 1] : null,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : null,
  };
}

/** One-time validation flag. */
let validated = false;

/**
 * Run content validation once per process (memoized). Safe to call from every
 * generateStaticParams / sitemap entry point.
 */
export function ensureValidContent(): void {
  if (!validated) {
    validateContent();
    validated = true;
  }
}

/**
 * Validate the entire content catalog. Throws (failing the build) with a
 * message naming the offending node id on the first violation.
 */
export function validateContent(): boolean {
  for (const language of getLanguages()) {
    const root = getLanguageTree(language);
    if (!root) continue;

    const seenIds = new Set<string>();

    const visit = (node: ConceptNode, depth: number) => {
      // Duplicate id within a language
      if (seenIds.has(node.id)) {
        throw new Error(`[content:${language}] duplicate node id "${node.id}"`);
      }
      seenIds.add(node.id);

      // level must be within [1,6] for real heading nodes (root is level 0)
      if (depth > 0 && (node.level < 1 || node.level > 6)) {
        throw new Error(
          `[content:${language}] node "${node.id}" has level ${node.level} outside [1,6]`
        );
      }

      // Every concept must have non-empty code and note
      for (const concept of node.concepts || []) {
        if (!concept.code || !String(concept.code).trim()) {
          throw new Error(
            `[content:${language}] concept "${concept.id || node.id}" has empty code`
          );
        }
        if (!concept.note || !String(concept.note).trim()) {
          throw new Error(
            `[content:${language}] concept "${concept.id || node.id}" has empty note`
          );
        }
      }

      // Duplicate sibling slug
      const childSlugs = new Set<string>();
      for (const child of node.children || []) {
        if (child.slug) {
          if (childSlugs.has(child.slug)) {
            throw new Error(
              `[content:${language}] duplicate sibling slug "${child.slug}" under node "${node.id}"`
            );
          }
          childSlugs.add(child.slug);
        }
      }

      for (const child of node.children || []) {
        visit(child, depth + 1);
      }
    };

    visit(root, 0);

    // Category must be one of the allowed keys
    const meta = getLanguageMeta(language);
    if (meta && !CATEGORY_KEYS.has(meta.category)) {
      throw new Error(`[content:${language}] invalid category "${meta.category}"`);
    }
  }
  return true;
}
