// InlineText: renders a plain string, turning `backtick` spans into inline
// <code> elements. Content notes use Markdown-style backticks; without this
// they render as literal backtick characters.

import { Fragment } from 'react';

export default function InlineText({ text }: { text?: string | null }) {
  if (!text) return null;
  // Odd indexes are the text between a pair of backticks.
  const parts = text.split('`');
  // An unmatched backtick (even count of separators) is left as plain text.
  if (parts.length % 2 === 0) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 && part ? (
          <code key={i} className="inline">
            {part}
          </code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
