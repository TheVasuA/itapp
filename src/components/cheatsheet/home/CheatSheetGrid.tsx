import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import TopicCard from "./TopicCard";
import { TOPICS, matchesTopic } from "@/lib/data/topics";
import { BROWSE_ALL, SHEETS_ANCHOR } from "@/lib/cheatsheet-constants";

/** "Popular Cheat Sheets" — the card grid, filtered by the ?q= search. */
export default function CheatSheetGrid({ query }: { query: string }) {
  const matches = TOPICS.filter((topic) => matchesTopic(topic, query));
  const term = query.trim();
  const searching = term !== "";

  return (
    <section className="dc-section dc-sheets" aria-labelledby="dc-sheets-title">
      <div className="dc-container">
        <div className="dc-section-head">
          <div>
            <h2 className="dc-section-title" id="dc-sheets-title">
              <span className="dc-section-icon">
                <LayoutGrid size={17} strokeWidth={2.3} aria-hidden="true" />
              </span>
              {searching ? `Results for “${term}”` : "Popular Cheat Sheets"}
            </h2>
            <p className="dc-section-sub">
              {searching
                ? `${matches.length} of ${TOPICS.length} topics match your search.`
                : "Choose a technology and get instant access to the most useful commands, syntax and examples."}
            </p>
          </div>

          {searching ? (
            <Link href={`/#${SHEETS_ANCHOR}`} className="dc-more">
              Clear search
              <ArrowRight size={13} strokeWidth={2.4} aria-hidden="true" />
            </Link>
          ) : (
            <Link href={BROWSE_ALL} className="dc-more">
              View All Cheat Sheets
              <ArrowRight size={13} strokeWidth={2.4} aria-hidden="true" />
            </Link>
          )}
        </div>

        {matches.length === 0 ? (
          <p className="dc-empty">
            Nothing matched “{term}”. Try a broader term like{" "}
            <strong>css</strong>, <strong>dom</strong> or <strong>grid</strong>.
          </p>
        ) : (
          <div className="dc-grid">
            {matches.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
