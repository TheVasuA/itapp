// SEO builders — metadata and JSON-LD for every generated page.
//
// `metadataBase` comes from the production domain env so relative OG/canonical
// URLs resolve to absolute. All builders guarantee non-empty title/description
// and never emit null/undefined required fields in JSON-LD.

import type { Metadata } from 'next';
import type { Crumb, VideoRef } from '@/lib/types';

/** A loosely-typed JSON-LD object. */
type JsonLd = Record<string, unknown>;

const SITE_NAME = 'Dev Learning Platform';
const SITE_TAGLINE =
  'Free tutorials and copy-first code examples for programming and database/query languages.';
const ORG_LOGO_PATH = '/og/default.png';
const DEFAULT_LOCALE = 'en_US';

/** Social/authority profiles for Organization.sameAs (helps entity SEO). */
const ORG_SAME_AS = (process.env.NEXT_PUBLIC_ORG_SAMEAS || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

/**
 * Canonical site URL resolved from environment.
 * Priority: NEXT_PUBLIC_SITE_URL > SITE_URL > VERCEL_URL > localhost fallback.
 */
export const siteUrl: string = (() => {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    'http://localhost:3000';
  return url.replace(/\/$/, '');
})();

/** metadataBase for the Next.js root layout. */
export const metadataBase = new URL(siteUrl);

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path = '/'): string {
  const base = siteUrl.replace(/\/$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

/** Ensure a string is non-empty; return a safe fallback otherwise. */
function ensureNonEmpty(value: string | undefined | null, fallback: string): string {
  return value && value.trim() ? value.trim() : fallback;
}

/**
 * Clamp a description to an SEO-friendly length (~155–160 chars) at a word
 * boundary, appending an ellipsis when truncated.
 */
function shapeDescription(text: string | undefined | null, fallback: string): string {
  const raw = ensureNonEmpty(
    (text || '').replace(/\s+/g, ' ').replace(/`/g, '').trim(),
    fallback
  );
  if (raw.length <= 160) return raw;
  const clipped = raw.slice(0, 157);
  const lastSpace = clipped.lastIndexOf(' ');
  return `${clipped.slice(0, lastSpace > 80 ? lastSpace : 157).trim()}…`;
}

/** Common stop words to drop when deriving keywords from titles. */
const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'of', 'in', 'on', 'to', 'for', 'with',
  'vs', 'is', 'are', 'be', 'by', 'as', 'at', 'from', 'into', 'your', 'you',
]);

/**
 * Derive a deduplicated keyword list from a set of phrases. Adds each full
 * phrase plus its meaningful individual words. Returns up to `max` keywords.
 */
function deriveKeywords(phrases: Array<string | undefined>, max = 12): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  const add = (kw: string) => {
    const k = kw.toLowerCase().trim();
    if (!k || seen.has(k) || k.length < 2) return;
    seen.add(k);
    out.push(kw.trim());
  };
  for (const phrase of phrases.filter(Boolean) as string[]) {
    add(phrase);
    for (const word of phrase.split(/[\s,/|]+/)) {
      const cleaned = word.replace(/[^\w+#.-]/g, '');
      if (cleaned && !STOP_WORDS.has(cleaned.toLowerCase())) add(cleaned);
    }
  }
  return out.slice(0, max);
}

/** hreflang alternates for a single-language (English) site. */
function hreflangFor(path: string): Record<string, string> {
  const canonical = path || '/';
  return { en: canonical, 'x-default': canonical };
}

// ---------------------------------------------------------------------------
// generateMetadata helpers
// ---------------------------------------------------------------------------

interface BuildMetadataOpts {
  title?: string;
  description?: string;
  path?: string;
  ogType?: string;
  images?: string[];
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Core metadata builder. Guarantees non-empty title, non-empty description,
 * alternates.canonical, Open Graph + Twitter card fields on every call.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  ogType = 'article',
  images,
  keywords,
  publishedTime,
  modifiedTime,
}: BuildMetadataOpts): Metadata {
  const safeTitle = ensureNonEmpty(title, SITE_NAME);
  const safeDescription = shapeDescription(
    description,
    `Learn programming and database/query languages on ${SITE_NAME}.`
  );
  const canonical = path || '/';
  const ogImages = (images && images.length > 0 ? images : [ORG_LOGO_PATH]).map(
    (src) => ({ url: src, width: 1200, height: 630, alt: safeTitle })
  );
  const keywordList =
    Array.isArray(keywords) && keywords.length ? keywords : undefined;

  return {
    title: safeTitle,
    description: safeDescription,
    ...(keywordList ? { keywords: keywordList } : {}),
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: siteUrl }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: 'technology',
    alternates: {
      canonical,
      languages: hreflangFor(canonical),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: safeTitle,
      description: safeDescription,
      url: absoluteUrl(canonical),
      siteName: SITE_NAME,
      type: ogType as 'article' | 'website',
      locale: DEFAULT_LOCALE,
      images: ogImages,
      ...(ogType === 'article' && publishedTime
        ? { publishedTime, modifiedTime: modifiedTime || publishedTime }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: safeTitle,
      description: safeDescription,
      images: ogImages.map((i) => i.url),
    },
  };
}

interface ConceptMetadataOpts {
  concept: string;
  language: string;
  description?: string;
  path: string;
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
}

/** Concept page metadata using the title pattern "{Concept} in {Language}". */
export function buildConceptMetadata({
  concept,
  language,
  description,
  path,
  keywords,
  publishedTime,
  modifiedTime,
}: ConceptMetadataOpts): Metadata {
  const safeConcept = ensureNonEmpty(concept, 'Topic');
  const safeLang = ensureNonEmpty(language, 'Programming');
  const derived = deriveKeywords([
    `${safeConcept} in ${safeLang}`,
    `${safeLang} ${safeConcept}`,
    `${safeLang} tutorial`,
    `${safeConcept} example`,
    `learn ${safeLang}`,
    safeConcept,
    safeLang,
    ...(keywords || []),
  ]);
  return buildMetadata({
    title: `${safeConcept} in ${safeLang}`,
    description: shapeDescription(
      description,
      `Learn ${safeConcept} in ${safeLang} with clear explanations and copy-first code examples. Part of the free ${safeLang} tutorial on ${SITE_NAME}.`
    ),
    path,
    ogType: 'article',
    keywords: derived,
    publishedTime,
    modifiedTime,
  });
}

interface LanguageMetadataOpts {
  language: string;
  description?: string;
  path: string;
  topics?: string[];
}

/** Language landing page metadata. */
export function buildLanguageMetadata({
  language,
  description,
  path,
  topics,
}: LanguageMetadataOpts): Metadata {
  const safeLang = ensureNonEmpty(language, 'Programming');
  const keywords = deriveKeywords([
    `${safeLang} tutorial`,
    `learn ${safeLang}`,
    `${safeLang} examples`,
    `${safeLang} programming`,
    `${safeLang} for beginners`,
    safeLang,
    ...(topics || []),
  ]);
  return buildMetadata({
    title: `${safeLang} Tutorial`,
    description: shapeDescription(
      description,
      `Learn ${safeLang} from fundamentals to advanced topics with structured, copy-first code examples. Free ${safeLang} tutorial on ${SITE_NAME}.`
    ),
    path,
    ogType: 'website',
    keywords,
  });
}

interface ProjectMetadataOpts {
  title: string;
  description?: string;
  path: string;
  tags?: string[];
}

/** Project page metadata. */
export function buildProjectMetadata({
  title,
  description,
  path,
  tags,
}: ProjectMetadataOpts): Metadata {
  const safeTitle = ensureNonEmpty(title, 'Project');
  const keywords = deriveKeywords([
    `${safeTitle} architecture`,
    `${safeTitle} tech stack`,
    'system design',
    'project tutorial',
    safeTitle,
    ...(tags || []),
  ]);
  return buildMetadata({
    title: safeTitle,
    description: shapeDescription(
      description,
      `Explore the ${safeTitle} project: recommended tech stack and a system-design diagram on ${SITE_NAME}.`
    ),
    path,
    ogType: 'article',
    keywords,
  });
}

/** Home page metadata. */
export function buildHomeMetadata(): Metadata {
  return buildMetadata({
    title: `${SITE_NAME} — Learn Programming & Databases Free`,
    description:
      'Free, structured tutorials for 22 programming languages and 17 database/query languages, with copy-first code examples, real-world projects, and system-design diagrams.',
    path: '/',
    ogType: 'website',
    keywords: [
      'programming tutorials',
      'learn to code',
      'coding examples',
      'database tutorial',
      'SQL tutorial',
      'JavaScript tutorial',
      'Python tutorial',
      'system design',
      'free programming course',
    ],
  });
}

// ---------------------------------------------------------------------------
// Unified buildJsonLd
// ---------------------------------------------------------------------------

interface ConceptForJsonLd {
  title?: string;
  concepts?: Array<{ note?: string }>;
  slug?: string | string[];
}

/** Unified JSON-LD builder for concept pages. */
export function buildJsonLd(
  concept: ConceptForJsonLd,
  ancestors: Crumb[],
  language: string,
  videos: VideoRef[] = [],
  opts: { languageLabel?: string } = {}
): JsonLd[] {
  const results: JsonLd[] = [];
  const { languageLabel } = opts;

  // 1. BreadcrumbList — length equals ancestor count
  results.push(buildBreadcrumbJsonLd(ancestors));

  // 2. TechArticle
  const headline = ensureNonEmpty(
    concept && concept.title ? concept.title : '',
    'Concept'
  );
  const description = shapeDescription(
    concept && concept.concepts && concept.concepts[0] && concept.concepts[0].note
      ? concept.concepts[0].note
      : '',
    `Learn ${headline} with structured code examples.`
  );
  const conceptPath =
    concept && concept.slug
      ? `/${language}/${Array.isArray(concept.slug) ? concept.slug.join('/') : concept.slug}`
      : `/${language}`;

  results.push(
    buildArticleJsonLd({
      headline: languageLabel ? `${headline} in ${languageLabel}` : headline,
      description,
      path: conceptPath,
      programmingLanguage: languageLabel,
      about: [headline, languageLabel].filter(Boolean) as string[],
    })
  );

  // 3. VideoObjects — one per video, omitted when empty
  if (Array.isArray(videos) && videos.length > 0) {
    for (const v of videos) {
      if (!v) continue;
      results.push(buildVideoJsonLd(v));
    }
  }

  return results;
}

// ---------------------------------------------------------------------------
// Individual JSON-LD helpers
// ---------------------------------------------------------------------------

/** Build a BreadcrumbList JSON-LD object. */
export function buildBreadcrumbJsonLd(crumbs: Crumb[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: (crumbs || []).map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: ensureNonEmpty(crumb.name, `Item ${i + 1}`),
      item: absoluteUrl(crumb.path || '/'),
    })),
  };
}

interface ArticleJsonLdOpts {
  headline: string;
  description?: string;
  path: string;
  programmingLanguage?: string;
  about?: string[];
  keywords?: string[];
  datePublished?: string;
  dateModified?: string;
}

/** Build a TechArticle JSON-LD object. */
export function buildArticleJsonLd({
  headline,
  description,
  path,
  programmingLanguage,
  about,
  keywords,
  datePublished,
  dateModified,
}: ArticleJsonLdOpts): JsonLd {
  const url = absoluteUrl(path || '/');
  const org = {
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(ORG_LOGO_PATH),
    },
  };
  const article: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: ensureNonEmpty(headline, 'Article'),
    description: shapeDescription(description, 'Learn with code-first examples.'),
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: 'en',
    isAccessibleForFree: true,
    datePublished: datePublished || '2024-01-01',
    dateModified: dateModified || new Date().toISOString().slice(0, 10),
    publisher: org,
    author: org,
  };
  if (programmingLanguage) {
    article.proficiencyLevel = 'Beginner';
    article.dependencies = programmingLanguage;
    article.about = { '@type': 'Thing', name: programmingLanguage };
  }
  if (Array.isArray(about) && about.length) {
    article.about = about
      .filter(Boolean)
      .map((name) => ({ '@type': 'Thing', name }));
  }
  if (Array.isArray(keywords) && keywords.length) {
    article.keywords = keywords.join(', ');
  }
  return article;
}

interface CourseJsonLdOpts {
  language: string;
  description?: string;
  path: string;
  topics?: string[];
}

/** Course + LearningResource JSON-LD for a language landing page. */
export function buildCourseJsonLd({
  language,
  description,
  path,
  topics = [],
}: CourseJsonLdOpts): JsonLd[] {
  const safeLang = ensureNonEmpty(language, 'Programming');
  const url = absoluteUrl(path || '/');
  const org = {
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
    logo: { '@type': 'ImageObject', url: absoluteUrl(ORG_LOGO_PATH) },
  };
  const course: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${safeLang} Tutorial`,
    description: shapeDescription(
      description,
      `A free, structured ${safeLang} tutorial with copy-first code examples.`
    ),
    url,
    inLanguage: 'en',
    isAccessibleForFree: true,
    provider: org,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: 'PT10H',
      name: `${safeLang} self-paced tutorial`,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      category: 'Free',
    },
  };
  if (Array.isArray(topics) && topics.length) {
    course.about = topics
      .filter(Boolean)
      .slice(0, 20)
      .map((t) => ({ '@type': 'Thing', name: t }));
    course.teaches = topics.filter(Boolean).slice(0, 20);
  }
  return [course];
}

/** FAQPage JSON-LD from an array of { question, answer } pairs. */
export function buildFaqJsonLd(
  qas: Array<{ question: string; answer: string }> = []
): JsonLd | null {
  const items = (qas || []).filter((q) => q && q.question && q.answer);
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((q) => ({
      '@type': 'Question',
      name: ensureNonEmpty(q.question, 'Question'),
      acceptedAnswer: {
        '@type': 'Answer',
        text: ensureNonEmpty(q.answer, 'Answer'),
      },
    })),
  };
}

/** Build a VideoObject JSON-LD entry. */
export function buildVideoJsonLd(v: VideoRef): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: ensureNonEmpty(v.title, 'Related Video'),
    description: ensureNonEmpty(v.description || v.title, 'Tutorial video'),
    thumbnailUrl: v.thumbnail || `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
    uploadDate: v.publishedAt || '1970-01-01',
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.videoId}`,
  };
}

/** WebSite + Organization JSON-LD for the home page. */
export function buildSiteJsonLd(): JsonLd[] {
  const org: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
    description: SITE_TAGLINE,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(ORG_LOGO_PATH),
    },
  };
  if (ORG_SAME_AS.length) org.sameAs = ORG_SAME_AS;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      alternateName: 'DevLearn',
      url: siteUrl,
      description: SITE_TAGLINE,
      inLanguage: 'en',
      publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${siteUrl}/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    org,
  ];
}

interface CollectionJsonLdOpts {
  name: string;
  description?: string;
  path: string;
  items?: Crumb[];
}

/** CollectionPage + ItemList JSON-LD for a hub/index page (home, projects). */
export function buildCollectionJsonLd({
  name,
  description,
  path,
  items = [],
}: CollectionJsonLdOpts): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: ensureNonEmpty(name, SITE_NAME),
    description: shapeDescription(description, SITE_TAGLINE),
    url: absoluteUrl(path || '/'),
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: siteUrl },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: (items || []).map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: ensureNonEmpty(it.name, `Item ${i + 1}`),
        url: absoluteUrl(it.path || '/'),
      })),
    },
  };
}

// ---------------------------------------------------------------------------
// Convenience wrapper
// ---------------------------------------------------------------------------

/** Generate metadata for a concept route page. */
export function generateConceptPageMetadata({
  concept,
  language,
  description,
  path,
}: {
  concept: string;
  language: string;
  description?: string;
  path: string;
}): Metadata {
  return buildConceptMetadata({ concept, language, description, path });
}

export { SITE_NAME };
