'use client';

// NavigationDropdown: desktop mega-menu panel under the "Languages" button.
// Categories are laid out as columns; each lists its languages with their
// brand color dot. Rendered inside the sticky header (absolute, top-full).

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Layers } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { MenuCategory } from '@/lib/types';

interface Props {
  menuData: MenuCategory[];
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export default function NavigationDropdown({
  menuData,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: Props) {
  const pathname = usePathname();
  const activeLanguage = pathname?.split('/')[1] || '';
  const total = menuData.reduce((n, c) => n + c.languages.length, 0);

  return (
    <div
      className="absolute inset-x-0 top-full z-50 hidden border-b border-border bg-popover text-popover-foreground shadow-xl md:block motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-1 motion-safe:duration-150"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="menu"
      aria-label="Languages"
    >
      <div className="mx-auto max-h-[75vh] w-full max-w-7xl overflow-y-auto px-6 py-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4">
          {menuData.map((cat) => (
            <div key={cat.key} className="min-w-0">
              <div className="mb-2 flex items-center justify-between px-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {cat.label}
                </h3>
                <span className="text-[11px] tabular-nums text-muted-foreground/70">
                  {cat.languages.length}
                </span>
              </div>
              <ul className="space-y-0.5">
                {cat.languages.map((lang) => {
                  const active = activeLanguage === lang.key;
                  return (
                    <li key={lang.key}>
                      <Link
                        href={`/${lang.key}`}
                        onClick={onClose}
                        role="menuitem"
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'group flex min-h-9 items-center gap-2.5 rounded-md px-2 text-sm motion-safe:transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          active ? 'bg-primary/10 font-medium text-primary' : 'text-foreground/85'
                        )}
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-background"
                          style={{ backgroundColor: lang.color || 'hsl(var(--primary))' }}
                          aria-hidden="true"
                        />
                        <span className="truncate group-hover:text-foreground">{lang.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4 text-sm">
          <p className="text-muted-foreground">
            {total} languages, every concept code-first.
          </p>
          <div className="flex items-center gap-1">
            <Link
              href="/projects"
              onClick={onClose}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Layers className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              Projects
            </Link>
            <Link
              href="/#languages"
              onClick={onClose}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 font-medium text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Browse all
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
