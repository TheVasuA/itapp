// Footer: site footer (server component). Brand, link columns built from the
// content registry, and the copyright line. Wraps cleanly at mobile widths.

import Link from 'next/link';

import { SITE_NAME } from '@/lib/seo';
import { getLanguagesByCategory } from '@/lib/content';
import Brand from '@/components/navigation/Brand';

const linkClass =
  'inline-flex min-h-8 items-center text-sm text-muted-foreground motion-safe:transition-colors hover:text-foreground';

export default function Footer() {
  const year = new Date().getFullYear();
  const grouped = getLanguagesByCategory();

  const pick = (keys: string[], max: number) =>
    keys.flatMap((k) => grouped[k] || []).slice(0, max);

  const columns = [
    { title: 'Programming', items: pick(['frontend', 'backend', 'systems'], 6) },
    { title: 'Databases', items: pick(['database-sql', 'database-nosql'], 6) },
  ];

  return (
    <footer className="mt-16 border-t border-border bg-muted/30">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Copy-first tutorials for programming and database languages, plus real-world
            projects with system-design diagrams.
          </p>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={`${col.title} languages`}>
            <p className="mb-3 text-sm font-semibold">{col.title}</p>
            <ul className="space-y-1">
              {col.items.map((lang) => (
                <li key={lang.key}>
                  <Link href={`/${lang.key}`} className={linkClass}>
                    {lang.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav aria-label="Explore">
          <p className="mb-3 text-sm font-semibold">Explore</p>
          <ul className="space-y-1">
            <li>
              <Link href="/#languages" className={linkClass}>
                All languages
              </Link>
            </li>
            <li>
              <Link href="/projects" className={linkClass}>
                Projects
              </Link>
            </li>
            <li>
              <Link href="/search" className={linkClass}>
                Search
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto w-full max-w-7xl px-4 py-5 text-xs text-muted-foreground">
          &copy; {year} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
