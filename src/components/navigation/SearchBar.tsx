'use client';

// SearchBar: navbar search input. Stores the query in searchSlice and
// navigates to /search?q={query}. Press "/" anywhere to focus it.
//
// The search page computes results itself from ?q=, so this component does
// NOT import the search index (that would pull every language's content into
// the root layout bundle every page downloads).

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

import { setQuery } from '@/store/slices/searchSlice';
import { useAppDispatch } from '@/store/hooks';
import { Input } from '@/components/ui/input';

export default function SearchBar() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  // "/" focuses search unless the user is already typing somewhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = value.trim();
    dispatch(setQuery(q));
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <form onSubmit={submit} role="search" className="relative hidden sm:block">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search topics..."
        aria-label="Search concepts"
        className="h-11 w-44 rounded-lg bg-muted/50 pl-9 pr-10 focus-visible:bg-background lg:w-64"
      />
      <kbd className="pointer-events-none absolute right-3 top-1/2 inline-flex h-5 min-w-5 -translate-y-1/2 select-none items-center justify-center rounded border border-border bg-muted px-1 font-mono text-[10px] font-medium text-muted-foreground">
        /
      </kbd>
    </form>
  );
}
