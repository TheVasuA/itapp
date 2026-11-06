// Language landing route — topic index for a single language. Statically
// generated for every registered language; unknown languages 404.

import { notFound } from 'next/navigation';
import Link from 'next/link';

import {
  getLanguages,
  getLanguageMeta,
  getLanguageTree,
  getNavTree,
} from '@/lib/content';
import {
  buildLanguageMetadata,
  buildArticleJsonLd,
  buildCourseJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import Sidebar from '@/components/layout/Sidebar';
import SidebarTrigger from '@/components/layout/SidebarTrigger';
import { FREE_TOPIC_LIMIT } from '@/lib/auth';
import type { ConceptNode } from '@/lib/types';
import { ArrowRight, ChevronRight } from 'lucide-react';
import LanguageLogo from '@/components/content/LanguageLogo';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { badgeSoft, badgeMuted } from '@/lib/styles';
import { Button } from '@/components/ui/button';
import { getCategories, getFirstConceptPath, getAllConceptPaths } from '@/lib/content';
import Breadcrumbs from '@/components/seo/Breadcrumbs';



export function generateStaticParams() {
  return getLanguages().map((language) => ({ language }));
}

type LanguageParams = { language: string };

/** Top-level topic titles for a language, used for keywords and Course.teaches. */
function topLevelTopicTitles(language: string) {
  const root = getLanguageTree(language);
  return (root?.children || []).map((n) => n.title).filter(Boolean);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LanguageParams>;
}) {
  const { language } = await params;
  const meta = getLanguageMeta(language);
  if (!meta) return {};
  return buildLanguageMetadata({
    language: meta.label,
    description: meta.description,
    path: `/${meta.key}`,
    topics: topLevelTopicTitles(language),
  });
}

/** Strip Markdown-style backticks from a note used as a short description. */
function plain(text?: string | null) {
  return text ? text.replace(/`/g, '') : null;
}

/** Nested links for subtopics (any depth) inside a section card. */
function SubtopicList({
  language,
  nodes,
  prefix,
  depth = 0,
}: {
  language: string;
  nodes: ConceptNode[];
  prefix: string[];
  depth?: number;
}) {
  return (
    <ul className={depth === 0 ? 'space-y-0.5' : 'ml-3 mt-0.5 space-y-0.5 border-l border-border pl-2'}>
      {nodes.map((node) => {
        const chain = node.slug ? [...prefix, node.slug] : prefix;
        const href = node.slug ? `/${language}/${chain.join('/')}` : null;
        return (
          <li key={node.id}>
            {href ? (
              <Link
                href={href}
                className="group flex min-h-9 items-center gap-2 rounded-md px-2 text-sm text-foreground/85 motion-safe:transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-muted-foreground motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
                <span className="truncate">{node.title}</span>
              </Link>
            ) : (
              <span className="flex min-h-9 items-center px-2 text-sm font-medium">{node.title}</span>
            )}
            {node.children && node.children.length > 0 && (
              <SubtopicList language={language} nodes={node.children} prefix={chain} depth={depth + 1} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Top-level sections as a grid of cards, each listing its subtopics. */
function TopicTree({ language, nodes }: { language: string; nodes: ConceptNode[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {nodes.map((node, i) => {
        const chain = node.slug ? [node.slug] : [];
        const href = node.slug ? `/${language}/${chain.join('/')}` : null;
        const description = plain(
          node.concepts?.[0]?.note || node.children?.[0]?.concepts?.[0]?.note
        );
        const childCount = node.children?.length ?? 0;
        return (
          <li key={node.id}>
            <Card className="h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold tabular-nums text-primary">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-base leading-snug">
                      {href ? (
                        <Link
                          href={href}
                          className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {node.title}
                        </Link>
                      ) : (
                        node.title
                      )}
                    </CardTitle>
                    {description && (
                      <CardDescription className="mt-1 line-clamp-2">{description}</CardDescription>
                    )}
                  </div>
                  {childCount > 0 && (
                    <Badge variant="outline" className={`${badgeMuted} shrink-0 tabular-nums`}>
                      {childCount}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              {childCount > 0 && (
                <CardContent>
                  <SubtopicList language={language} nodes={node.children!} prefix={chain} />
                </CardContent>
              )}
            </Card>
          </li>
        );
      })}
    </ol>
  );
}

export default async function LanguagePage({
  params,
}: {
  params: Promise<LanguageParams>;
}) {
  const { language } = await params;
  const meta = getLanguageMeta(language);
  const root = getLanguageTree(language);
  if (!meta || !root) notFound();

  const navTree = getNavTree(language);
  const topics = topLevelTopicTitles(language);
  const path = `/${meta.key}`;

  // Content-derived FAQ improves long-tail coverage and can earn FAQ rich results.
  const faqs = [
    {
      question: `What is ${meta.label}?`,
      answer: meta.description,
    },
    {
      question: `Is this ${meta.label} tutorial free?`,
      answer: `Yes. The entire ${meta.label} tutorial on ${'Dev Learning Platform'} is free, with copy-first code examples you can run immediately.`,
    },
    topics.length
      ? {
          question: `What topics does the ${meta.label} tutorial cover?`,
          answer: `It covers ${topics.slice(0, 8).join(', ')}${
            topics.length > 8 ? ', and more' : ''
          }.`,
        }
      : null,
  ].filter((f): f is { question: string; answer: string } => Boolean(f));

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: meta.label, path },
    ]),
    buildArticleJsonLd({
      headline: `Learn ${meta.label}`,
      description: meta.description,
      path,
      programmingLanguage: meta.label,
      keywords: topics,
    }),
    ...buildCourseJsonLd({
      language: meta.label,
      description: meta.description,
      path,
      topics,
    }),
    buildFaqJsonLd(faqs),
  ].filter((x): x is Record<string, unknown> => Boolean(x));

  const categoryLabel = getCategories().find((c) => c.key === meta.category)?.label;
  const first = getFirstConceptPath(language);
  const startHref = first ? `/${language}/${first.join('/')}` : null;
  const pageCount = getAllConceptPaths().filter((p) => p.language === language).length;

  return (
    <div className="mx-auto flex w-full max-w-7xl gap-8 px-4 py-8">
      <Sidebar
        language={language}
        tree={navTree}
        activeSlug={[]}
        freeLimit={FREE_TOPIC_LIMIT}
      />

      <div className="min-w-0 flex-1 overflow-x-hidden">
        <JsonLd data={jsonLd} />
        <SidebarTrigger />
        <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: meta.label, path }]} />

        <header className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
            <LanguageLogo languageKey={meta.key} label={meta.label} color={meta.color} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                {categoryLabel && <Badge variant="outline" className={badgeSoft}>{categoryLabel}</Badge>}
                <Badge variant="outline" className="tabular-nums">
                  {pageCount} pages
                </Badge>
              </div>
              <h1 className="text-3xl font-extrabold sm:text-4xl">{meta.label}</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">{meta.description}</p>
              {startHref && (
                <Button asChild className="mt-5 h-11">
                  <Link href={startHref}>
                    Start learning
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </header>

        <div className="mb-4 mt-10 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold">Topics</h2>
          <span className="text-sm text-muted-foreground">
            {topics.length} sections
          </span>
        </div>
        <TopicTree language={language} nodes={root.children ?? []} />
      </div>
    </div>
  );
}
