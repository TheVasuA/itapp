import Link from "next/link";
import { Zap } from "lucide-react";
import HeroArt from "./HeroArt";
import SearchForm from "./SearchForm";
import { POPULAR_SEARCHES } from "@/lib/data/topics";
import { HERO_ANCHOR, SHEETS_ANCHOR } from "@/lib/cheatsheet-constants";

/** Dark hero band: pitch, search box, popular searches and the artwork. */
export default function Hero({ query }: { query: string }) {
  return (
    <section className="dc-section dc-hero" aria-labelledby={HERO_ANCHOR}>
      <div className="dc-container dc-hero-grid">
        <div>
          <p className="dc-eyebrow">
            Code Faster
            <Zap size={14} strokeWidth={2.4} />
            Learn Smarter
            <Zap size={14} strokeWidth={2.4} />
            Build Better
          </p>

          <h1 className="dc-hero-title" id={HERO_ANCHOR}>
            Dev<b>Cheet</b>
          </h1>
          <p className="dc-hero-subtitle">Your Developer Cheat Sheet Hub</p>
          <p className="dc-hero-copy">
            Quick, simple and comprehensive cheat sheets for developers. Save
            time, learn faster, and code like a pro.
          </p>

          <SearchForm query={query} />

          <div className="dc-popular">
            <span className="dc-popular-label">Popular Searches:</span>
            {POPULAR_SEARCHES.map((term) => {
              const active = term.toLowerCase() === query.trim().toLowerCase();
              return (
                <Link
                  key={term}
                  href={`/?q=${encodeURIComponent(term)}#${SHEETS_ANCHOR}`}
                  className={`dc-pill${active ? " is-active" : ""}`}
                >
                  {term}
                </Link>
              );
            })}
          </div>
        </div>

        <HeroArt />
      </div>
    </section>
  );
}
