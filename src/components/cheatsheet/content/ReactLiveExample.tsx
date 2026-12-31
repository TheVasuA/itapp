"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Play, RotateCcw } from "lucide-react";

/* Live, editable, runnable React examples for /react.

   ReactContent is a Server Component and hands this client component a plain
   string of JSX (lib/data/react-live.ts). The code appears in a <textarea>
   the visitor can edit. On Run:

    1. @babel/standalone is lazy-loaded and compiles the JSX in the browser,
    2. the result is evaluated in a scope that already has React and every
       hook, so demos just define `function App`,
    3. the App component is rendered into the preview panel below.

   The code runs client-side in the page context (same as the existing
   LiveExample console runner) — this static site holds no session or
   server-authoritative state to be at risk. @babel/standalone is code-split
   so other routes never pay its ~2.5 MB cost. */

type Status = "idle" | "compiling" | "rendered" | "error";

const STATUS_LABEL: Record<Status, string> = {
  idle: "Edit the component, then press Run to render it live.",
  compiling: "Compiling JSX…",
  rendered: "Rendered — edit and press Run again to update.",
  error: "Could not render — see the message in the preview below.",
};

function toMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

/* ---------------------------------------------------------------------------
   Lightweight JS/JSX syntax highlighter for the editor.

   The <textarea> gets transparent text with a visible caret, and a <pre>
   holding these tokens is painted underneath it (the classic overlay editor:
   the textarea stays the real input, the pre is the colored mirror). Scrolling
   is synced in onScroll. Tokens are theme-aware via the --dc-code-* variables
   defined in devcheet.css. No dependency — a single scanner pass. */

const TOKEN_RE = new RegExp(
  [
    // 1 comments
    "(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*)",
    // 2 strings, incl. template literals (kept simple: no nested ${} code)
    "(\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\[\\s\\S]|[^`\\\\])*`)",
    // 3 keywords
    "(\\b(?:import|from|export|default|function|return|const|let|var|if|else|for|while|do|switch|case|break|continue|new|class|extends|typeof|instanceof|try|catch|finally|throw|await|async|this|super|delete|void)\\b)",
    // 4 literals
    "(\\b(?:true|false|null|undefined|NaN)\\b)",
    // 5 numbers
    "(\\b(?:0[xX][\\da-fA-F]+|\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)\\b)",
    // 6 JSX tags, incl. the opening < and optional /
    "(<\\/?[A-Za-z][\\w.]*)",
    // 7 call-site identifiers (name right before "(")
    "([A-Za-z_$][\\w$]*)(?=\\s*\\()",
  ].join("|"),
  "g",
);

const TOKEN_CLASS = [
  "",
  "tok-cmt",
  "tok-str",
  "tok-kw",
  "tok-lit",
  "tok-num",
  "tok-tag",
  "tok-fn",
];

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlight(code: string): string {
  let out = "";
  let last = 0;
  TOKEN_RE.lastIndex = 0;
  for (let m = TOKEN_RE.exec(code); m !== null; m = TOKEN_RE.exec(code)) {
    out += escapeHtml(code.slice(last, m.index));
    let group = 1;
    while (group < m.length && m[group] === undefined) group++;
    out += `<span class="${TOKEN_CLASS[group]}">${escapeHtml(m[group])}</span>`;
    last = m.index + m[0].length;
  }
  out += escapeHtml(code.slice(last));
  // Trailing newline so the mirror's last line renders at full height.
  return out + "\n";
}

/** Rewrite module syntax the script-scope evaluator cannot run.
 *
 *  Demos are compiled with Babel and executed via `new Function`, which is a
 *  script — not a module — so a literal `import …` survives compilation and
 *  throws "Cannot use import statement outside a module" at run time. The
 *  scope already has React and every hook, so imports are pure sugar here:
 *
 *  - `import { useState, useEffect as fx } from "react"`
 *      → `const { useState, useEffect: fx } = React;`
 *  - `import React from "react"` / `import * as R from "react"` → aliased
 *  - `import type …` → dropped (type-only, vanishes at compile time)
 *  - `export default function App` → `function App`
 *  - anything else still importing → friendly error, not a cryptic one. */
function prepareSource(source: string): string {
  const prepared = source
    .replace(/^[ \t]*import\s+type\s+[^;]*;[ \t]*\r?\n?/gm, "")
    .replace(
      /^[ \t]*import\s+([^;]+?)\s+from\s+["']react["'][ \t]*;?[ \t]*\r?\n?/gm,
      (_match: string, clause: string) => {
        const spec = clause.trim();
        const namespace = spec.match(/^\*\s+as\s+(\w+)$/);
        if (namespace !== null) return `const ${namespace[1]} = React;\n`;
        const named = spec.match(/\{([^}]*)\}/);
        if (named === null) {
          // Default import (with or without extra named bindings).
          const def = spec.match(/^(\w+)\s*,/);
          const namedPart = spec.match(/,\s*\{([^}]*)\}/);
          if (def !== null) return `const ${def[1]} = React;\n`;
          if (namedPart !== null) {
            return `const { ${rewriteBindings(namedPart[1])} } = React;\n`;
          }
          return "";
        }
        return `const { ${rewriteBindings(named[1])} } = React;\n`;
      },
    )
    .replace(/\bexport\s+default\s+/g, "")
    .replace(
      /\bexport\s+(?=\{|\bconst\b|\blet\b|\bvar\b|\bfunction\b|\bclass\b)/g,
      "",
    );

  if (/^[ \t]*import\b/m.test(prepared)) {
    throw new Error(
      'Only imports from "react" are supported here — React, every hook and fragments are already in scope, so this import line can simply be deleted.',
    );
  }
  return prepared;
}

/** `{ useState, useEffect as fx }` → `useState, useEffect: fx` */
function rewriteBindings(inner: string): string {
  return inner
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => entry.replace(/^(\w+)\s+as\s+(\w+)$/, "$1: $2"))
    .join(", ");
}

/** Catch render-phase errors (not caught by the try/catch around eval). */
class DemoBoundary extends React.Component<
  { children: React.ReactNode },
  { message: string | null }
> {
  state: { message: string | null } = { message: null };

  static getDerivedStateFromError(err: unknown) {
    return { message: toMessage(err) };
  }

  componentDidCatch(err: unknown) {
    // Keep the console informative without failing the run silently.
    console.error("[React demo]", err);
  }

  render() {
    if (this.state.message !== null) {
      return <p className="dc-react-err">{this.state.message}</p>;
    }
    return this.props.children;
  }
}

export default function ReactLiveExample({
  initialSource,
  hint,
}: {
  initialSource: string;
  hint?: string;
}) {
  const [source, setSource] = useState(initialSource);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<Root | null>(null);
  const runningRef = useRef(false);
  const hlRef = useRef<HTMLPreElement | null>(null);

  // Colored mirror of the source for the editor overlay, recomputed per edit.
  const html = useMemo(() => highlight(source), [source]);

  // Keep the highlight layer aligned with the textarea while it scrolls.
  function syncScroll(ta: HTMLTextAreaElement) {
    const pre = hlRef.current;
    if (pre !== null) {
      pre.scrollTop = ta.scrollTop;
      pre.scrollLeft = ta.scrollLeft;
    }
  }

  async function run() {
    if (runningRef.current) return;
    setStatus("compiling");
    setError(null);
    runningRef.current = true;

    try {
      const mod = await import("@babel/standalone");
      const Babel = (mod.default ?? mod) as typeof import("@babel/standalone");
      const result = Babel.transform(prepareSource(source), {
        // TypeScript so visitors may annotate their edits; classic JSX runtime
        // because the compiled code runs as a plain script in a scope that
        // already has React — the default automatic runtime emits an
        // `import … from "react/jsx-runtime"` that `new Function` cannot run.
        presets: ["typescript", ["react", { runtime: "classic" }]],
        filename: "react-live.tsx",
      });
      if (result === null || typeof result.code !== "string") {
        throw new Error("Babel produced no output.");
      }

      // Wrap the compiled JSX in a scope that already has React and the
      // standard hooks, so a demo starts with `function App() { … }` and may
      // call React.useState / bare hooks / fragments freely.
      const body = `return (() => {
${result.code}
; return typeof App === "function" ? App : undefined; })()`;

      const factory = new Function(
        "React",
        "useState",
        "useEffect",
        "useRef",
        "useMemo",
        "useCallback",
        "useReducer",
        "useContext",
        "createContext",
        "useLayoutEffect",
        "useId",
        "useTransition",
        "useDeferredValue",
        "useSyncExternalStore",
        body
      );

      const Component = factory(
        React,
        React.useState,
        React.useEffect,
        React.useRef,
        React.useMemo,
        React.useCallback,
        React.useReducer,
        React.useContext,
        React.createContext,
        React.useLayoutEffect,
        React.useId,
        React.useTransition,
        React.useDeferredValue,
        // useSyncExternalStore was added in React 18 — always available here.
        React.useSyncExternalStore
      );

      if (typeof Component !== "function") {
        throw new Error(
          'Define a function named "App" at the top of your demo.'
        );
      }

      const container = containerRef.current;
      if (container === null) throw new Error("Preview panel not mounted yet.");

      if (rootRef.current === null) {
        rootRef.current = createRoot(container);
      }
      const element = React.createElement(
        DemoBoundary,
        null,
        React.createElement(Component)
      );
      rootRef.current.render(element);
      setStatus("rendered");
    } catch (err) {
      setStatus("error");
      setError(toMessage(err));
      // Drop the previous run's DOM so a stale result can't masquerade as the
      // output of the broken edit.
      rootRef.current?.unmount();
      rootRef.current = null;
      containerRef.current?.replaceChildren();
    } finally {
      runningRef.current = false;
    }
  }

  // Auto-run the initial example once so visitors see the demo immediately.
  // Deferred with requestAnimationFrame: setState inside a synchronous effect
  // body triggers cascading renders, so the first render is pushed off-task.
  useEffect(() => {
    const container = containerRef.current;
    const root = rootRef;
    const frame = requestAnimationFrame(() => {
      void run();
    });
    return () => {
      cancelAnimationFrame(frame);
      root.current?.unmount();
      root.current = null;
      container?.replaceChildren();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function reset() {
    rootRef.current?.unmount();
    rootRef.current = null;
    containerRef.current?.replaceChildren();
    setSource(initialSource);
    setError(null);
    setStatus("idle");
  }

  return (
    <div className="dc-react-live">
      <div className="dc-react-live-editor">
        <span className="dc-react-live-label">
          <code>function App() {"{ … }"}</code> — edit, then run
        </span>
        <div className="dc-react-live-stack">
          <pre
            className="dc-react-live-hl"
            aria-hidden="true"
            ref={hlRef}
            dangerouslySetInnerHTML={{ __html: html }}
          />
          <textarea
            value={source}
            onChange={(event) => setSource(event.target.value)}
            onScroll={(event) => syncScroll(event.currentTarget)}
            spellCheck={false}
            aria-label="Editable React example source"
            wrap="off"
          />
        </div>
      </div>

      {hint ? <p className="dc-react-live-hint">{hint}</p> : null}

      <div className="dc-react-live-toolbar">
        <button
          type="button"
          className="dc-react-live-run"
          onClick={() => void run()}
        >
          <Play size={13} strokeWidth={2.4} aria-hidden="true" />
          {status === "compiling" ? "Compiling…" : "Run"}
        </button>
        <button
          type="button"
          className="dc-react-live-reset"
          onClick={reset}
          title="Restore the original example"
        >
          <RotateCcw size={13} strokeWidth={2.4} aria-hidden="true" />
          Reset
        </button>
        <span className={`dc-react-live-status dc-react-live-status-${status}`}>
          {STATUS_LABEL[status]}
        </span>
      </div>

      <div className="dc-react-live-preview">
        <span className="dc-react-live-preview-label">Preview</span>
        {status === "idle" && (
          <p className="dc-react-live-empty">Press Run to render the demo.</p>
        )}
        {/* React never manages children of this node — it is owned by the
            createRoot() instance below. Mixing React children with manual
            DOM manipulation here causes removeChild hydration errors. */}
        <div className="dc-react-live-preview-body" ref={containerRef} />
        {error ? <p className="dc-react-err">{error}</p> : null}
      </div>
    </div>
  );
}