// LanguageDirectory: server component listing every language grouped by
// category (stable category order). Each language is one shadcn Card wrapped
// in a single link to its landing page, so the directory has exactly one link
// per language. No client JS.

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { getCategories, getLanguagesByCategory } from '@/lib/content';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { badgeMuted } from '@/lib/styles';
import LanguageLogo from '@/components/content/LanguageLogo';

export default function LanguageDirectory() {
  const categories = getCategories();
  const grouped = getLanguagesByCategory();

  return (
    <div className="space-y-14">
      {categories.map((category) => {
        const langs = grouped[category.key];
        if (!langs || langs.length === 0) return null; // omit empty categories

        return (
          <section key={category.key} aria-labelledby={`cat-${category.key}`}>
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-border pb-3">
              <h2 id={`cat-${category.key}`} className="text-xl font-semibold sm:text-2xl">
                {category.label}
              </h2>
              <Badge variant="outline" className={`${badgeMuted} tabular-nums`}>
                {langs.length} {langs.length === 1 ? 'language' : 'languages'}
              </Badge>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {langs.map((lang) => {
                const color = lang.color || 'hsl(var(--primary))';
                return (
                  <Link
                    key={lang.key}
                    href={`/${lang.key}`}
                    className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Card className="relative flex h-full flex-col overflow-hidden motion-safe:transition-all motion-safe:duration-200 group-hover:border-primary/40 group-hover:shadow-md motion-safe:group-hover:-translate-y-0.5">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 opacity-0 motion-safe:transition-opacity group-hover:opacity-100"
                        style={{ backgroundColor: color }}
                      />
                      <CardHeader className="flex-row items-start gap-3 space-y-0">
                        <LanguageLogo languageKey={lang.key} label={lang.label} color={lang.color} />
                        <div className="min-w-0 flex-1">
                          <CardTitle className="text-base leading-snug">{lang.label}</CardTitle>
                          <CardDescription className="mt-1 line-clamp-2">
                            {lang.tagline}
                          </CardDescription>
                        </div>
                      </CardHeader>
                      <CardFooter className="mt-auto justify-between text-sm">
                        <span className="font-medium text-primary">Learn {lang.label}</span>
                        <ArrowRight
                          className="h-4 w-4 text-primary motion-safe:transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </CardFooter>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
