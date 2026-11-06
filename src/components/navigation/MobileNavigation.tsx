'use client';

// MobileNavigation: slide-over drawer for mobile (<md), built on the shadcn
// Sheet (Radix Dialog), which provides the focus trap, Escape / overlay
// dismissal and body scroll lock. Open state lives in uiSlice.navDrawerOpen.
// Categories are accordion groups (one open at a time, also in uiSlice).

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Layers, Search } from 'lucide-react';

import { setNavDrawerOpen, toggleMobileCategory } from '@/store/slices/uiSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { cn } from '@/lib/utils';
import type { MenuCategory } from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { largeClose } from '@/lib/styles';
import Brand from './Brand';

const rowClass =
  'flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium motion-safe:transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function MobileNavigation({ menuData = [] }: { menuData?: MenuCategory[] }) {
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.ui.navDrawerOpen);
  const expanded = useAppSelector((state) => state.ui.mobileExpandedCategories);
  const pathname = usePathname();

  const activeLanguage = pathname?.split('/')[1] || '';
  const close = () => dispatch(setNavDrawerOpen(false));

  return (
    <Sheet open={open} onOpenChange={(next) => dispatch(setNavDrawerOpen(next))}>
      <SheetContent side="left" className={`flex w-[300px] max-w-[85vw] flex-col gap-0 p-0 sm:max-w-[85vw] ${largeClose} md:hidden`}>
        <SheetHeader className="h-14 shrink-0 flex-row items-center space-y-0 border-b border-border px-4 pr-14 text-left">
          <SheetTitle asChild>
            <div>
              <Brand onClick={close} />
            </div>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Browse languages and projects
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
          <div className="space-y-0.5">
            <Link
              href="/search"
              onClick={close}
              aria-current={pathname?.startsWith('/search') ? 'page' : undefined}
              className={cn(rowClass, pathname?.startsWith('/search') && 'bg-primary/10 text-primary')}
            >
              <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              Search
            </Link>
            <Link
              href="/projects"
              onClick={close}
              aria-current={pathname?.startsWith('/projects') ? 'page' : undefined}
              className={cn(rowClass, pathname?.startsWith('/projects') && 'bg-primary/10 text-primary')}
            >
              <Layers className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              Projects
            </Link>
          </div>

          <p className="mb-1 mt-5 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Languages
          </p>

          <div className="space-y-0.5">
            {menuData.map((cat) => {
              const isOpen = !!expanded[cat.key];
              const hasActive = cat.languages.some((l) => l.key === activeLanguage);
              const panelId = `mnav-${cat.key}`;

              return (
                <div key={cat.key}>
                  <button
                    type="button"
                    onClick={() => dispatch(toggleMobileCategory(cat.key))}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={cn(rowClass, 'justify-between', hasActive && !isOpen && 'text-primary')}
                  >
                    <span className="flex items-center gap-2">
                      {cat.label}
                      <span className="rounded-full bg-muted px-1.5 text-[11px] tabular-nums text-muted-foreground">
                        {cat.languages.length}
                      </span>
                    </span>
                    <ChevronRight
                      className={cn(
                        'h-4 w-4 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200',
                        isOpen && 'rotate-90'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <ul id={panelId} className="mb-1 ml-5 border-l border-border py-1 pl-2">
                      {cat.languages.map((lang) => {
                        const active = activeLanguage === lang.key;
                        return (
                          <li key={lang.key}>
                            <Link
                              href={`/${lang.key}`}
                              onClick={close}
                              aria-current={active ? 'page' : undefined}
                              className={cn(
                                'flex min-h-11 items-center gap-2.5 rounded-md px-2.5 text-sm motion-safe:transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                active ? 'bg-primary/10 font-medium text-primary' : 'text-foreground/85'
                              )}
                            >
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: lang.color || 'hsl(var(--primary))' }}
                                aria-hidden="true"
                              />
                              {lang.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        <div className="shrink-0 border-t border-border px-4 py-3">
          <p className="text-center text-xs text-muted-foreground">Learn. Build. Ship.</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
