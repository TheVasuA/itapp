import { REACT_SECTIONS } from "@/lib/data/react";
import { REACT_LIVE_EXAMPLES } from "@/lib/data/react-live";
import ReactLiveExample from "./ReactLiveExample";

/* React cheat sheet body.

   Follows the same contract as JavascriptContent: an outer `<section id>` per
   group with an `<h2>`, then `.snippet` cards whose own `<h2>` sits above a
   `.codeblock` of one `<code>` per line — so cheat-sheet.css, devcheet.css and
   the contents sidebar all keep working without changes.

   Each card can carry an optional extra, looked up by the same
   "Group / Card title" key:
   - REACT_LIVE_EXAMPLES → an editable, runnable demo below the reference code
   ReactLiveExample is the only Client Component here; ReactContent stays a
   Server Component. */

export default function ReactContent() {
  return (
    <section id="react">
      {REACT_SECTIONS.map((group) => (
        <section key={group.id} id={group.id}>
          <h2>{group.title}</h2>
          {group.cards.map((card) => {
            const key = `${group.title} / ${card.title}`;
            const live = REACT_LIVE_EXAMPLES[key];
            return (
              <div
                key={`${group.id}-${card.title}`}
                className={`snippet span-${card.span ?? 3}`}
              >
                <h2>{card.title}</h2>
                <div className="codeblock">
                  {card.lines.map((line, index) => (
                    // A blank entry is a spacer: `code` is white-space: pre, so
                    // an empty one would collapse to zero height.
                    <code key={index}>{line === "" ? "\u00a0" : line}</code>
                  ))}
                </div>
                {live ? (
                  <ReactLiveExample
                    initialSource={live.source}
                    hint={live.hint}
                  />
                ) : null}
              </div>
            );
          })}
        </section>
      ))}
    </section>
  );
}