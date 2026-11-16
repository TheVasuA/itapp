'use client';

// MainNavbar: sticky, translucent top bar.
//
// Desktop (>=md): brand, "Languages" mega-menu trigger (NavigationDropdown),
//   Projects link, search and theme toggle.
// Mobile (<md): hamburger opens MobileNavigation (shadcn Sheet); a search icon
//   links to /search because the inline search box is hidden on small screens.

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronLeft, ChevronRight, Menu, Search } from 'lucide-react';

import { toggleNavDrawer } from '@/store/slices/uiSlice';
import { useAppDispatch } from '@/store/hooks';
import { cn } from '@/lib/utils';
import type { MenuCategory } from '@/lib/types';
import { Button } from '@/components/ui/button';

import Brand from './Brand';
import ThemeToggle from './ThemeToggle';
import SearchBar from './SearchBar';
import NavigationDropdown from './NavigationDropdown';
import MobileNavigation from './MobileNavigation';

const navLinkClass =
  'inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-muted-foreground motion-safe:transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function MainNavbar({ menuData = [] }: { menuData?: MenuCategory[] }) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const [megaOpen, setMegaOpen] = useState(false);
  const [canScrollTechnologies, setCanScrollTechnologies] = useState({
    left: false,
    right: false,
  });
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const technologyNavRef = useRef<HTMLDivElement | null>(null);

  const openMega = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaOpen(true);
  }, []);

  const scheduleMegaClose = useCallback(() => {
    closeTimerRef.current = setTimeout(() => setMegaOpen(false), 200);
  }, []);

  const closeMega = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setMegaOpen(false);
  }, []);

  // Escape closes the mega menu.
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMega();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [megaOpen, closeMega]);

  // Clicking outside the header closes it.
  useEffect(() => {
    if (!megaOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeMega();
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [megaOpen, closeMega]);

  // Route changes close it.
  useEffect(() => {
    closeMega();
  }, [pathname, closeMega]);

  // Clear any pending close timer on unmount.
  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    const element = technologyNavRef.current;
    if (!element) return;

    const updateScrollButtons = () => {
      setCanScrollTechnologies({
        left: element.scrollLeft > 0,
        right: element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
      });
    };

    updateScrollButtons();
    element.addEventListener('scroll', updateScrollButtons, { passive: true });
    const observer = new ResizeObserver(updateScrollButtons);
    observer.observe(element);

    return () => {
      element.removeEventListener('scroll', updateScrollButtons);
      observer.disconnect();
    };
  }, [menuData]);

  const scrollTechnologies = (direction: 'left' | 'right') => {
    technologyNavRef.current?.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  };

  const totalLanguages = menuData.reduce((sum, cat) => sum + cat.languages.length, 0);
  const onProjects = pathname?.startsWith('/projects');
  const onLanguage = menuData.some((c) => c.languages.some((l) => pathname?.split('/')[1] === l.key));

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/70"
        onMouseLeave={scheduleMegaClose}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-2 px-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => dispatch(toggleNavDrawer())}
            aria-label="Open navigation"
            className="-ml-2 h-11 w-11 hover:bg-muted hover:text-foreground md:hidden"
          >
            <Menu className="!size-5" aria-hidden="true" />
          </Button>

          <Brand onClick={closeMega} />

          <nav aria-label="Primary" className="ml-6 hidden items-center gap-1 md:flex">
            <div onMouseEnter={openMega}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => (megaOpen ? closeMega() : openMega())}
                className={cn(navLinkClass, (megaOpen || onLanguage) && 'text-foreground', megaOpen && 'bg-muted')}
              >
                Languages
                {totalLanguages > 0 && (
                  <span className="rounded-full bg-primary/10 px-1.5 py-px text-[10px] font-semibold tabular-nums text-primary">
                    {totalLanguages}
                  </span>
                )}
                <ChevronDown
                  className={cn('h-3.5 w-3.5 motion-safe:transition-transform', megaOpen && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>
            </div>

            <Link
              href="/projects"
              onClick={closeMega}
              onMouseEnter={closeMega}
              aria-current={onProjects ? 'page' : undefined}
              className={cn(navLinkClass, onProjects && 'bg-muted text-foreground')}
            >
              Projects
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <SearchBar />
            <Button asChild variant="ghost" size="icon" className="h-11 w-11 text-muted-foreground hover:bg-muted hover:text-foreground sm:hidden">
              <Link href="/search" aria-label="Search">
                <Search className="!size-[18px]" aria-hidden="true" />
              </Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>

        {megaOpen && (
          <NavigationDropdown
            menuData={menuData}
            onClose={closeMega}
            onMouseEnter={openMega}
            onMouseLeave={scheduleMegaClose}
          />
        )}

        <nav
          aria-label="Languages secondary navigation"
          className="border-t border-border/60 bg-muted/30"
        >
          <div className="mx-auto flex h-11 max-w-7xl items-center gap-1 px-2">
            <button
              type="button"
              onClick={() => scrollTechnologies('left')}
              disabled={!canScrollTechnologies.left}
              aria-label="Scroll languages left"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div
              ref={technologyNavRef}
              className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-2 touch-pan-x overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
            <span className="mr-2 shrink-0 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            </span>
            {menuData.flatMap((category) => category.languages).map((language) => {
              const active = pathname?.split('/')[1] === language.key;
              return (
                <Link
                  key={language.key}
                  href={`/${language.key}`}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex h-8 shrink-0 items-center rounded-md px-2.5 text-sm motion-safe:transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active
                      ? 'bg-primary/10 font-medium text-primary'
                      : 'text-muted-foreground'
                  )}
                >
                  {language.label}
                </Link>
              );
            })}
            </div>
            <button
              type="button"
              onClick={() => scrollTechnologies('right')}
              disabled={!canScrollTechnologies.right}
              aria-label="Scroll languages right"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <MobileNavigation menuData={menuData} />
    </>
  );
}
