'use client';

// Search results page: client-side filtering of the build-time search index,
// driven by searchSlice. Syncs from the ?q= param whenever it changes.

import { Suspense, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Search, SearchX } from 'lucide-react';

import { setQuery, setResults } from '@/store/slices/searchSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { searchConcepts } from '@/lib/search-index';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { badgeSoft } from '@/lib/styles';
import { Skeleton } from '@/components/ui/skeleton';

function SearchResults() {
  const dispatch = useAppDispatch();
  const params = useSearchParams();
  const query = useAppSelector((state) => state.search.query);
  const results = useAppSelector((state) => state.search.results);

  // Sync from the URL whenever ?q= changes (first load, and navbar searches
  // submitted while already on /search).
  const urlQuery = params.get('q') || '';
  useEffect(() => {
    dispatch(setQuery(urlQuery));
    dispatch(setResults(searchConcepts(urlQuery)));
  }, [urlQuery, dispatch]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    dispatch(setQuery(q));
    dispatch(setResults(searchConcepts(q)));
  };

  const trimmed = query.trim();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Search</h1>
      <p className="mt-2 text-muted-foreground">
        Find a concept across every language and database.
      </p>

      <div className="relative mt-6">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={query}
          onChange={onChange}
          placeholder="Try closures, joins, async, pointers..."
          aria-label="Search concepts"
          autoFocus
          className="min-h-12 rounded-xl pl-12 text-base"
        />
      </div>

      <div className="mt-6" aria-live="polite">
        {trimmed && results.length > 0 && (
          <p className="mb-3 text-sm text-muted-foreground">
            <span className="font-medium tabular-nums text-foreground">{results.length}</span>{' '}
            {results.length === 1 ? 'result' : 'results'} for &ldquo;{trimmed}&rdquo;
          </p>
        )}

        {trimmed && results.length === 0 && (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-12 text-center">
            <SearchX className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium">No results for &ldquo;{trimmed}&rdquo;</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Check the spelling or try a broader term.
            </p>
          </div>
        )}

        <ul className="space-y-3">
          {results.map((r) => (
            <li key={r.path}>
              <Link
                href={r.path}
                className="group block rounded-xl border border-border bg-card p-4 shadow-sm motion-safe:transition-all hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="outline" className={badgeSoft}>{r.languageLabel}</Badge>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 font-semibold group-hover:text-primary">{r.title}</p>
                {r.snippet && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {r.snippet.replace(/`/g, '')}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SearchFallback() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <Skeleton className="h-10 w-40" />
      <Skeleton className="mt-6 h-12 w-full rounded-xl" />
      <div className="mt-6 space-y-3">
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchResults />
    </Suspense>
  );
}
