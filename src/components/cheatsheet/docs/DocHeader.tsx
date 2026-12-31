import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CHEAT_SHEETS } from "@/lib/data/cheat-sheets";

/* Page header for the cheat sheet routes: the same dark band as the home page
   hero, followed by chips to jump between sheets. It owns the page's only
   <h1> — the content components deliberately don't render one. */

export default function DocHeader({
  eyebrow,
  title,
  copy,
  current,
  hideTitle,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  /** href of the sheet being viewed, so its chip is highlighted. */
  current?: string;
  /** Visually hide the h1 (kept in the DOM for screen readers / SEO). */
  hideTitle?: boolean;
}) {
  return (
    <div className="dc-doc-head">
      <div className="dc-container">
        <Link href="/" className="dc-back">
          <ArrowLeft size={13} strokeWidth={2.4} aria-hidden="true" />
          All cheat sheets
        </Link>

        <p className="dc-doc-eyebrow">{eyebrow}</p>
        <h1
          className={`dc-doc-title${hideTitle ? " dc-visually-hidden" : ""}`}
        >
          {title}
        </h1>
        <p className="dc-doc-copy">{copy}</p>

        <div className="dc-doc-chips">
          {CHEAT_SHEETS.map((sheet) => (
            <Link
              key={sheet.href}
              href={sheet.href}
              className={`dc-pill${sheet.href === current ? " is-active" : ""}`}
              aria-current={sheet.href === current ? "page" : undefined}
            >
              {sheet.name}
            </Link>
          ))}
          <Link
            href="/cheatsheets/tools"
            className={`dc-pill${"/cheatsheets/tools" === current ? " is-active" : ""}`}
            aria-current={"/cheatsheets/tools" === current ? "page" : undefined}
          >
            Tools
            <ArrowRight size={12} strokeWidth={2.4} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
