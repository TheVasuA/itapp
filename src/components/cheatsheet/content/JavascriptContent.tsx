import { JS_SECTIONS } from "@/lib/data/javascript";
import { JS_LIVE_EXAMPLES } from "@/lib/data/javascript-live";
import LiveExample from "./LiveExample";

/* JavaScript cheat sheet body.

   The markup matches the hand-written sheets exactly — outer `<section>`,
   one `<section>` per group with an `<h2>`, then `.snippet` cards whose own
   `<h2>` sits above a `.codeblock` of one `<code>` per line — so
   cheat-sheet.css, devcheet.css and the contents sidebar all keep working
   without changes. Only the source of the text differs: lib/data/javascript.ts
   instead of ~2,000 lines of escaped JSX.

   Any card with a matching key in lib/data/javascript-live.ts additionally
   gets an interactive `<LiveExample>` runner beneath its reference code, so a
   visitor can press Run and see the concept execute. LiveExample is the only
   Client Component here; JavascriptContent stays a Server Component.

   The page <h1> comes from the DevCheet doc header (app/javascript/page.tsx). */

export default function JavascriptContent() {
  return (
    <section id="javascript">
      {JS_SECTIONS.map((group) => (
        <section key={group.id} id={group.id}>
          <h2>{group.title}</h2>
          {group.cards.map((card) => {
            const live = JS_LIVE_EXAMPLES[`${group.title} / ${card.title}`];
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
                {live && <LiveExample run={live} label="Run example" />}
              </div>
            );
          })}
        </section>
      ))}
    </section>
  );
}
