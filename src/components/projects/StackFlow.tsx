// StackFlow — server component rendering a project's recommended tech stack as
// layered groups. Each TechRef shows its icon, name, and reason. Techs with a
// non-null languageKey link to /{languageKey} as real anchors (no client JS).

import Link from 'next/link';
import { ArrowDown, ArrowUpRight, icons } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import type { StackLayer } from '@/lib/types';

/**
 * Resolve a Lucide icon component by name string.
 * Returns null if the name is not found in the icon set.
 */
function getIcon(name?: string): LucideIcon | null {
  if (!name) return null;
  const lib = icons as unknown as Record<string, LucideIcon>;
  return lib[name] || null;
}

export default function StackFlow({ stack = [] }: { stack?: StackLayer[] }) {
  if (!stack.length) return null;

  return (
    <section className="my-6 space-y-4" aria-label="Tech Stack">
      {stack.map((layer, i) => (
        <div key={layer.label}>
          <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] tabular-nums text-primary">
              {i + 1}
            </span>
            {layer.label}
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {layer.techs.map((tech) => {
              const IconComponent = getIcon(tech.icon);

              const body = (
                <Card
                  className={
                    tech.languageKey
                      ? 'h-full motion-safe:transition-all hover:border-primary/40 hover:shadow-md'
                      : 'h-full'
                  }
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2.5">
                      {IconComponent && (
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <IconComponent className="h-4 w-4 text-primary" aria-hidden="true" />
                        </span>
                      )}
                      <span className="font-semibold">{tech.name}</span>
                      {tech.languageKey && (
                        <ArrowUpRight
                          className="ml-auto h-4 w-4 text-muted-foreground"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    {tech.reason && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {tech.reason}
                      </p>
                    )}
                  </CardContent>
                </Card>
              );

              return tech.languageKey ? (
                <Link
                  key={tech.name}
                  href={`/${tech.languageKey}`}
                  className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {body}
                </Link>
              ) : (
                <div key={tech.name}>{body}</div>
              );
            })}
          </div>
          {i < stack.length - 1 && (
            <div className="mt-4 flex justify-center" aria-hidden="true">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
                <ArrowDown className="h-3.5 w-3.5" />
              </span>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
