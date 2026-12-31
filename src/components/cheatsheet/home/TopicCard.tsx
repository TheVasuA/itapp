import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Topic } from "@/lib/data/topics";

/** Coloured tile with either a lucide glyph or a short text glyph ("JS"). */
function TopicTile({ topic }: { topic: Topic }) {
  const Icon = topic.icon;
  return (
    <span
      className="dc-tile"
      style={{
        background: topic.tile,
        color: topic.glyphDark === true ? "#111827" : "#ffffff",
      }}
      aria-hidden="true"
    >
      {topic.glyph ?? (Icon ? <Icon size={19} strokeWidth={2.2} /> : null)}
    </span>
  );
}

/* One technology card. Topics without a route yet render as a plain <div>
   with a "soon" badge rather than a link to a 404. */
export default function TopicCard({ topic }: { topic: Topic }) {
  const body = (
    <>
      <span className="dc-card-top">
        <TopicTile topic={topic} />
      </span>
      <h3 className="dc-card-title">{topic.name}</h3>
      <span className="dc-card-copy">{topic.blurb}</span>
      <span className="dc-card-foot">
        <span>{topic.count}</span>
        {topic.soon === true ? (
          <>
            <span className="dc-soon">soon</span>
            <span className="dc-sr-only">Cheat sheet coming soon</span>
          </>
        ) : (
          <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
        )}
      </span>
    </>
  );

  if (topic.href === undefined) {
    return <div className="dc-card">{body}</div>;
  }

  return (
    <Link className="dc-card" href={topic.href}>
      {body}
    </Link>
  );
}
