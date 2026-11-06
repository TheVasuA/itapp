// Project detail route — stack flow + system-design diagram + JSON-LD.
// Statically generated for every project slug; unknown slugs 404.

import { notFound } from 'next/navigation';

import { getProject, getAllProjectSlugs, ensureValidProjects } from '@/lib/projects';
import {
  buildProjectMetadata,
  buildBreadcrumbJsonLd,
  buildArticleJsonLd,
} from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import StackFlow from '@/components/projects/StackFlow';
import SystemDesignDiagram from '@/components/projects/SystemDesignDiagram';
import { Badge } from '@/components/ui/badge';
import { badgeSoft, badgeMuted } from '@/lib/styles';
import * as Icons from 'lucide-react';
import { Layers, Network, type LucideIcon } from 'lucide-react';

/**
 * Generate static params from getAllProjectSlugs() so every project page is
 * pre-rendered at build time (SSG). Also triggers project validation once.
 */
export function generateStaticParams() {
  ensureValidProjects();
  return getAllProjectSlugs().map((slug) => ({ project: slug }));
}

/**
 * Generate per-page metadata using buildProjectMetadata from the SEO module.
 * Returns empty metadata for unknown slugs (the page will 404 at render).
 */
type ProjectParams = { project: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<ProjectParams>;
}) {
  const { project } = await params;
  const proj = getProject(project);
  if (!proj) return {};
  return buildProjectMetadata({
    title: proj.title,
    description: proj.summary,
    path: `/projects/${proj.slug}`,
    tags: proj.tags,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<ProjectParams>;
}) {
  const { project } = await params;
  const proj = getProject(project);
  if (!proj) notFound();

  const path = `/projects/${proj.slug}`;
  const iconLib = Icons as unknown as Record<string, LucideIcon>;
  const Icon = (proj.icon && iconLib[proj.icon]) || Layers;
  const crumbs = [
    { name: 'Projects', path: '/projects' },
    { name: proj.title, path },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, ...crumbs]),
          buildArticleJsonLd({
            headline: proj.title,
            description: proj.summary,
            path,
            about: [proj.title, 'system design', 'software architecture'],
            keywords: Array.isArray(proj.tags) ? proj.tags : undefined,
          }),
        ]}
      />
      <Breadcrumbs crumbs={crumbs} />

      <header className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
          <span
            aria-hidden="true"
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"
          >
            <Icon className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap gap-2">
              <Badge variant="outline" className={badgeSoft}>{proj.difficulty}</Badge>
              {(proj.tags || []).map((tag) => (
                <Badge key={tag} variant="outline" className={badgeMuted}>
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">{proj.title}</h1>
            <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{proj.summary}</p>
          </div>
        </div>
      </header>

      <section className="mt-12" aria-labelledby="stack-heading">
        <div className="mb-1 flex items-center gap-2">
          <Layers className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="stack-heading" className="text-2xl font-bold">Recommended stack</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Layer by layer, with why each technology fits. Linked techs open their tutorial.
        </p>
        <StackFlow stack={proj.stack} />
      </section>

      <section className="mt-12" aria-labelledby="design-heading">
        <div className="mb-1 flex items-center gap-2">
          <Network className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="design-heading" className="text-2xl font-bold">System design</h2>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          How requests flow between the main components.
        </p>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <SystemDesignDiagram
            design={proj.design}
            title={`${proj.title} architecture`}
            description={`High-level architecture for ${proj.title}.`}
          />
        </div>
      </section>
    </div>
  );
}
