import { Search } from "lucide-react";
import { SEARCH_INPUT_ID } from "@/lib/cheatsheet-constants";

/* The hero search box.

   A GET form whose action is "/" — submitting updates ?q= on the home page,
   so results are server rendered and the URL is shareable. Works with
   JavaScript disabled (progressive enhancement via native form GET). */

export default function SearchForm({ query }: { query: string }) {
  return (
    <form action="/" method="GET" className="dc-search">
      <Search
        className="dc-search-icon"
        size={17}
        strokeWidth={2.2}
        aria-hidden="true"
      />
      <label className="dc-sr-only" htmlFor={SEARCH_INPUT_ID}>
        Search cheat sheets
      </label>
      <input
        id={SEARCH_INPUT_ID}
        className="dc-search-input"
        type="search"
        name="q"
        defaultValue={query}
        placeholder="Search for cheat sheets... (e.g. python, git, sql)"
        autoComplete="off"
      />
      <button type="submit" className="dc-search-btn">
        Search
      </button>
    </form>
  );
}
