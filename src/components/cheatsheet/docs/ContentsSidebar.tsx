"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, LogIn, Search, X } from "lucide-react";
import { ROUTE_TECH } from "@/lib/data/tech-labels";
import { openSignInModal } from "@/store/slices/authSlice";
import { useAppDispatch } from "@/store/hooks";

/* "On this page" sidebar for the cheat sheet routes.

   It lists *every* title the page renders:
   - the page <h1> from DocHeader (level 1),
   - each topic heading, i.e. `section > h2` such as Templates or Elements
     (level 2),
   - each card heading, i.e. `.snippet > h2` such as "HTML Document" or
     "font-family:" (level 3).

   Headings that are part of a demo rather than titles are skipped: the
   `<code><h1>&lt;h1&gt;</h1></code>` samples in the HTML Headers card and the
   animated labels in animate.css examples.

   Every listed heading gets an id (slugified, deduped against ids already on
   the page) so each entry is deep-linkable, and the entry currently in view is
   highlighted. The list rebuilds on route change.

   Open/closed lives on <html data-contents>, written by ContentsToggle and
   applied before first paint by public/contents-init.js. */

type Entry = {
  id: string;
  text: string;
  level: 1 | 2 | 3;
  /** For a card (level 3): the id of the topic heading above it, so filtering
      can keep the group a match belongs to. */
  group?: string;
};

function slugify(text: string) {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug === "" ? "heading" : slug;
}

export default function ContentsSidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeId, setActiveId] = useState("");
  const [query, setQuery] = useState("");
  // Per-route "Task Completed" checklist state, keyed by heading id.
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const listRef = useRef<HTMLDivElement | null>(null);

  const build = useCallback(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>("main h1, main h2")
    );
    const used = new Set(
      Array.from(document.querySelectorAll<HTMLElement>("[id]")).map(
        (el) => el.id
      )
    );

    const next: Entry[] = [];
    let group: string | undefined;
    for (const heading of headings) {
      // Demo markup, not a title.
      if (heading.closest("code") !== null) continue;
      if (heading.classList.contains("animated")) continue;

      const text = (heading.textContent ?? "").replace(/\s+/g, " ").trim();
      if (text === "") continue;

      let level: 1 | 2 | 3 = 3;
      if (heading.tagName === "H1") {
        level = 1;
      } else if (heading.parentElement?.tagName === "SECTION") {
        level = 2;
      }

      if (heading.id === "") {
        const base = slugify(text);
        let id = base;
        let n = 2;
        while (used.has(id)) id = `${base}-${n++}`;
        heading.id = id;
      }
      used.add(heading.id);

      if (level === 2) group = heading.id;
      next.push({
        id: heading.id,
        text,
        level,
        group: level === 3 ? group : undefined,
      });
    }

    setEntries(next);
    setActiveId("");
  }, []);

  // New route: rebuild. Deferred a frame so collecting the headings never
  // cascades a render mid-effect (react-hooks/set-state-in-effect).
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      build();
      setQuery("");
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, build]);

  // Load this route's saved "Task Completed" state the same deferred way, so
  // localStorage is never read and state never set mid-effect.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(`dc-tasks:${pathname}`);
        setChecked(
          raw === null ? {} : (JSON.parse(raw) as Record<string, boolean>)
        );
      } catch {
        setChecked({});
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // Scroll-spy: highlight the entry whose heading is currently in view.
  useEffect(() => {
    if (entries.length === 0) return;

    let raf = 0;
    const measure = () => {
      raf = 0;
      const y = window.scrollY + 96;
      let current = entries[0].id;
      for (const entry of entries) {
        const el = document.getElementById(entry.id);
        if (el === null) continue;
        if (el.getBoundingClientRect().top + window.scrollY <= y) {
          current = entry.id;
        }
      }
      // At the very bottom, the last heading counts as in view.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        current = entries[entries.length - 1].id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (raf === 0) raf = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf !== 0) window.cancelAnimationFrame(raf);
    };
  }, [entries]);

  /* Filter: an entry is shown when its own text matches, when one of its
     cards matches (so the topic it belongs to stays as a label), or when the
     topic it sits under matches (so "dom" lists that whole group). */
  const needle = query.trim().toLowerCase();
  const shown = useMemo(() => {
    if (needle === "") return entries;

    const hits = new Set<string>();
    for (const entry of entries) {
      if (!entry.text.toLowerCase().includes(needle)) continue;
      hits.add(entry.id);
      if (entry.group !== undefined) hits.add(entry.group);
    }
    for (const entry of entries) {
      if (entry.group !== undefined && hits.has(entry.group)) {
        hits.add(entry.id);
      }
    }
    return entries.filter((entry) => hits.has(entry.id));
  }, [entries, needle]);

  // "Search JavaScript..." — the page <h1> is the level 1 entry.
  const pageTitle = entries.find((entry) => entry.level === 1)?.text ?? "";

  // Keep the active entry visible in the list while scrolling.
  useEffect(() => {
    if (activeId === "" || listRef.current === null) return;
    const link = listRef.current.querySelector<HTMLElement>(
      `.dc-toc-link[data-id="${CSS.escape(activeId)}"]`
    );
    link?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  // Toggle one checklist row and persist the whole per-route map.
  function toggleTask(id: string, done: boolean) {
    setChecked((prev) => {
      const next = { ...prev, [id]: done };
      try {
        localStorage.setItem(`dc-tasks:${pathname}`, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }

  // The checklist tracks the page title and each topic section — every
  // individual card would be far too fine-grained to tick off.
  const tasks = entries.filter(
    (entry) => entry.level === 1 || entry.level === 2
  );
  const doneCount = tasks.reduce(
    (count, task) => count + (checked[task.id] === true ? 1 : 0),
    0
  );

  // Nothing collected yet (server render / first frame): render no panel.
  if (entries.length === 0) return null;

  const techLabels: readonly string[] = ROUTE_TECH[pathname] ?? [];

  return (
    <aside id="dc-toc" className="dc-toc" aria-label="On this page">
      <p className="dc-toc-title">On this page</p>

      <div className="dc-toc-search">
        <Search size={13} strokeWidth={2.4} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
          }}
          placeholder={
            pageTitle === "" ? "Search headings..." : `Search ${pageTitle}...`
          }
          aria-label={
            pageTitle === ""
              ? "Search the contents of this page"
              : `Search ${pageTitle}`
          }
          autoComplete="off"
          spellCheck={false}
        />
        {query !== "" && (
          <button
            type="button"
            className="dc-toc-clear"
            aria-label="Clear search"
            onClick={() => setQuery("")}
          >
            <X size={13} strokeWidth={2.4} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="dc-toc-body">
        <div className="dc-toc-list" ref={listRef}>
          {shown.length === 0 ? (
            <p className="dc-toc-empty">No headings match “{query.trim()}”.</p>
          ) : (
            shown.map((entry) => (
              <a
                key={entry.id}
                href={`#${entry.id}`}
                data-id={entry.id}
                className={`dc-toc-link lvl-${entry.level}${
                  activeId === entry.id ? " is-active" : ""
                }`}
              >
                {entry.text}
              </a>
            ))
          )}
        </div>

        <section
          className="dc-toc-section"
          aria-labelledby="dc-toc-tasks-title"
        >
          <p className="dc-toc-title" id="dc-toc-tasks-title">
            Task Completed
          </p>
          <p className="dc-toc-progress">{doneCount} of {tasks.length} done</p>
          <ul className="dc-toc-task-list">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={`dc-toc-task${
                  checked[task.id] === true ? " is-done" : ""
                }`}
              >
                <label>
                  <input
                    type="checkbox"
                    checked={checked[task.id] === true}
                    onChange={(event) =>
                      toggleTask(task.id, event.target.checked)
                    }
                  />
                  <span className="dc-toc-task-text">{task.text}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        {techLabels.length > 0 ? (
          <section
            className="dc-toc-section"
            aria-labelledby="dc-toc-tech-title"
          >
            <p className="dc-toc-title" id="dc-toc-tech-title">
              Tech
            </p>
            <ul className="dc-toc-tech-list">
              {techLabels.map((label) => (
                <li key={label}>
                  <span className="dc-toc-chip">{label}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="dc-toc-section" aria-label="Account">
          <p className="dc-toc-title">Account</p>
          <nav className="dc-toc-auth" aria-label="Sign in">
            <button
              type="button"
              onClick={() => dispatch(openSignInModal())}
              className="dc-toc-auth-link dc-toc-auth-primary"
            >
              <LogIn size={13} strokeWidth={2.3} aria-hidden="true" />
              Sign in with Google
            </button>
          </nav>
        </section>
      </div>
    </aside>
  );
}

/* Header button that shows/hides the panel. State is the data-contents
   attribute on <html>, so the button and the panel never need shared React
   state — the same trick ThemeToggle uses for data-theme. */
export function ContentsToggle() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setOpen(document.documentElement.dataset.contents !== "closed")
    );
    return () => cancelAnimationFrame(id);
  }, []);

  function toggle() {
    const next = !open;
    setOpen(next);
    document.documentElement.dataset.contents = next ? "open" : "closed";
    try {
      localStorage.setItem("contents", next ? "open" : "closed");
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <button
      type="button"
      className="dc-icon-btn dc-contents-btn"
      aria-label="Toggle contents sidebar"
      aria-expanded={open}
      aria-controls="dc-toc"
      title={open ? "Hide contents" : "Show contents"}
      onClick={toggle}
    >
      <List size={16} strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
}
