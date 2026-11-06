// Home page: server component. Hero (single H1) with live catalog counts,
// then the LanguageDirectory listing every registered language by category.
// Metadata via buildHomeMetadata; JSON-LD uses WebSite/Organization.

import Link from 'next/link';
import { ArrowRight, BookOpen, Copy, Layers, Network } from 'lucide-react';

import LanguageDirectory from '@/components/layout/LanguageDirectory';
import JsonLd from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { badgeSoft } from '@/lib/styles';
import { buildHomeMetadata, buildSiteJsonLd, buildCollectionJsonLd } from '@/lib/seo';
import { getLanguages, getLanguageMeta, getAllConceptPaths, getFirstConceptPath } from '@/lib/content';
import { getProjects } from '@/lib/projects';

export const metadata = buildHomeMetadata();

const FEATURES = [
  {
    icon: Copy,
    title: 'Code first',
    body: 'Every concept opens with a runnable snippet and a one-click copy button.',
  },
  {
    icon: BookOpen,
    title: 'Explained clearly',
    body: 'A short note, key points, and a worked example follow each snippet.',
  },
  {
    icon: Network,
    title: 'Real systems',
    body: 'Projects pair a recommended stack with a system-design diagram.',
  },
];

export default function HomePage() {
  const languageKeys = getLanguages();
  const languageItems = languageKeys
    .map((key) => {
      const meta = getLanguageMeta(key);
      return meta ? { name: `${meta.label} Tutorial`, path: `/${key}` } : null;
    })
    .filter((it): it is { name: string; path: string } => Boolean(it));

  const topicCount = getAllConceptPaths().length;
  const projectCount = getProjects().length;
  const firstJs = getFirstConceptPath('javascript');
  const startHref = firstJs ? `/javascript/${firstJs.join('/')}` : '/javascript';

  const stats = [
    { value: languageKeys.length, label: 'Languages' },
    { value: `${Math.floor(topicCount / 100) * 100}+`, label: 'Topics' },
    { value: projectCount, label: 'Projects' },
  ];

  const jsonLd = [
    ...buildSiteJsonLd(),
    buildCollectionJsonLd({
      name: 'Programming & Database Language Tutorials',
      description: 'Browse free tutorials for programming languages and database/query languages.',
      path: '/',
      items: languageItems,
    }),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-14 text-center sm:pb-20 sm:pt-20">
          <Badge variant="outline" className={`${badgeSoft} mb-5 gap-1.5`}>
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Free and open curriculum
          </Badge>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            Learn to code with{' '}
            <span className="text-gradient whitespace-nowrap">copy-first</span> cheat sheets
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Programming and database languages, explained concept by concept. Read the code,
            copy it, then understand it with notes and worked examples.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href={startHref}>
                Start with JavaScript
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full hover:bg-muted hover:text-foreground sm:w-auto">
              <Link href="/projects">
                <Layers aria-hidden="true" />
                Explore projects
              </Link>
            </Button>
          </div>

          <dl className="mx-auto mt-12 grid max-w-lg grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card/70 py-4 shadow-sm backdrop-blur">
            {stats.map((s) => (
              <div key={s.label} className="px-2">
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Features */}
      <section aria-label="Why DevLearn" className="mx-auto w-full max-w-6xl px-4 py-12">
        <ul className="grid gap-4 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.title} className="flex gap-3 rounded-xl border border-border bg-card p-5 shadow-sm">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold">{f.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Directory */}
      <div id="languages" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 pb-16">
        <LanguageDirectory />
      </div>
    </>
  );
}
