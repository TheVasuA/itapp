// Shared domain types for the Dev Learning Platform.
//
// These are the real TypeScript versions of the JSDoc typedefs that previously
// lived in lib/content.js and lib/projects.js. Centralizing them here lets the
// content data, access layer, SEO builders, search index, and components all
// agree on a single shape.

// ---------------------------------------------------------------------------
// Content model
// ---------------------------------------------------------------------------

/** A single highlighted key point within a rich explanation. */
export interface ExplanationPoint {
  /** Short bold label for the key point. */
  term: string;
  /** The explanation for that point. */
  detail: string;
}

/** Optional rich, structured explanation attached to a concept. */
export interface Explanation {
  /** Optional sub-heading. */
  heading?: string;
  /** Intro prose (1-2 sentences). */
  intro?: string;
  /** Highlighted key points (bullets). */
  points?: ExplanationPoint[];
}

/** A single code + note (+ optional explanation/example) teaching unit. */
export interface Concept {
  id?: string;
  /** Required, non-empty source snippet. */
  code: string;
  /** Required, non-empty short summary. */
  note: string;
  /** Optional rich, structured explanation. */
  explanation?: Explanation;
  /** Optional worked example. */
  example?: string;
  /** Optional language hint for highlighting. */
  lang?: string;
}

/** A node in a language's topic tree. */
export interface ConceptNode {
  id: string;
  title: string;
  /** Heading depth 1..6 (the synthesized language root is level 0). */
  level: number;
  /** Present => routable page. */
  slug?: string;
  concepts?: Concept[];
  children?: ConceptNode[];
  /** Hand-authored videos take precedence over the fetched cache. */
  videos?: VideoRef[];
}

/** Category keys drive home-page section order and validation. */
export type CategoryKey =
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'systems'
  | 'scripting'
  | 'data'
  | 'database-sql'
  | 'database-nosql';

/** Ordered category descriptor. */
export interface Category {
  key: CategoryKey;
  label: string;
  order: number;
}

/** Per-language metadata descriptor. */
export interface LanguageMeta {
  key: string;
  label: string;
  tagline: string;
  description: string;
  category: CategoryKey;
  order: number;
  color?: string;
  icon?: string;
}

/** A registry entry: metadata + the ordered top-level topic nodes. */
export interface RegistryEntry {
  meta: LanguageMeta;
  topics: ConceptNode[];
}

/** The full language registry keyed by language key. */
export type Registry = Record<string, RegistryEntry>;

/** A lightweight, serializable navigation node (no concept bodies). */
export interface NavNode {
  id: string;
  title: string;
  slug?: string;
  hasContent: boolean;
  children: NavNode[];
}

// ---------------------------------------------------------------------------
// Search
// ---------------------------------------------------------------------------

/** One entry in the flat, build-time search index. */
export interface SearchEntry {
  language: string;
  languageLabel: string;
  slug: string[];
  path: string;
  title: string;
  snippet: string;
  /** Lowercased searchable text. */
  haystack: string;
}

// ---------------------------------------------------------------------------
// Videos
// ---------------------------------------------------------------------------

/** A reference to a related YouTube video for a topic. */
export interface VideoRef {
  videoId: string;
  title: string;
  channel?: string;
  thumbnail?: string;
  publishedAt?: string;
  description?: string;
  views?: number;
  likes?: number;
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

/** A reference to a recommended technology within a stack layer. */
export interface TechRef {
  name: string;
  /** Lucide icon name. */
  icon: string;
  /** Short justification for choosing this tech. */
  reason: string;
  /** Links to /{languageKey} when non-null; null otherwise. */
  languageKey: string | null;
}

/** A layer in a project's recommended tech stack. */
export interface StackLayer {
  /** Machine-readable layer key (e.g. "frontend", "backend", "database"). */
  layer: string;
  /** Human-readable layer heading. */
  label: string;
  techs: TechRef[];
}

/** A node in a system-design graph. */
export interface DesignNode {
  id: string;
  label: string;
  /** Layer this node belongs to (must be in SystemDesign.layers). */
  layer: string;
  /** Lucide icon name. */
  icon: string;
}

/** A directed edge in a system-design graph. */
export interface DesignEdge {
  from: string;
  to: string;
  label?: string;
}

/** The system-design data model for a project. */
export interface SystemDesign {
  nodes: DesignNode[];
  edges: DesignEdge[];
  /** Ordered layer names for column layout. */
  layers: string[];
}

/** A real-world project with a recommended stack and system-design graph. */
export interface Project {
  /** URL-friendly identifier, routable at /projects/{slug}. */
  slug: string;
  title: string;
  /** Lucide icon name. */
  icon: string;
  /** One-line project description. */
  summary: string;
  difficulty: string;
  tags: string[];
  stack: StackLayer[];
  design: SystemDesign;
}

// ---------------------------------------------------------------------------
// Breadcrumbs / SEO
// ---------------------------------------------------------------------------

/** A single breadcrumb crumb ({ name, path }). */
export interface Crumb {
  name: string;
  path: string;
}

// ---------------------------------------------------------------------------
// Navigation menu (Navbar / MobileNav)
// ---------------------------------------------------------------------------

/** A language entry within a nav mega-menu category. */
export interface MenuLanguage {
  key: string;
  label: string;
  tagline?: string;
  color?: string;
}

/** A category group in the nav mega-menu. */
export interface MenuCategory {
  key: string;
  label: string;
  navLabel: string;
  languages: MenuLanguage[];
}
