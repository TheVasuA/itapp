"use client";

import { useState } from "react";

/* Live, runnable example runner for the JavaScript cheat sheet.

   JavascriptContent is a Server Component and hands this client component a
   plain array of source lines. On "Run" we evaluate the source inside a
   synthetic async scope (so `await` works), pass it a captured `console`,
   and print whatever was logged into the output panel below.

   The source is authored by the site (lib/data/javascript-live.ts), not by
   the visitor, and only ever talks to the injected `console` mock — it cannot
   touch this page's DOM, so running is safe. */

type Status = "idle" | "running" | "done" | "error";

const STATUS_LABEL: Record<Status, string> = {
  idle: "Press Run to see the output.",
  running: "Running…",
  done: "Done.",
  error: "Threw an error.",
};

/** Format one value the way a REPL would, guarded against deep nesting. */
function toDisplay(value: unknown, depth = 0): string {
  if (depth > 4) return "...";
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (typeof value === "string") return value;
  if (typeof value === "boolean" || typeof value === "bigint") {
    return String(value);
  }
  if (typeof value === "number") {
    return Number.isNaN(value) ? "NaN" : String(value);
  }
  if (typeof value === "symbol") return String(value);
  if (typeof value === "function") {
    const name = (value as { name?: string }).name;
    return `<function ${name || "anonymous"}>`;
  }
  if (typeof value === "object" && value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value === "object" && Array.isArray(value)) {
    return `[${(value as unknown[]).map((v) => toDisplay(v, depth + 1)).join(", ")}]`;
  }
  if (typeof value === "object") {
    try {
      const entries = Object.entries(value as Record<string, unknown>)
        .map(([k, v]) => `${k}: ${toDisplay(v, depth + 1)}`)
        .join(", ");
      return `{ ${entries} }`;
    } catch {
      return String(value);
    }
  }
  return String(value);
}

/** Return a readable message for any thrown value. */
function describeError(err: unknown): string {
  if (err && typeof err === "object" && err instanceof Error) {
    return err.message;
  }
  return String(err);
}

export default function LiveExample({
  run,
  label = "Run example",
}: {
  run: string[];
  label?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [lines, setLines] = useState<string[]>([]);

  /** Snapshot the collected output and stop the spinner. */
  const settle = (out: string[], next: Status) => {
    setLines(out.length ? [...out] : ["// (no output)"]);
    setStatus(next);
    setBusy(false);
  };

  function execute() {
    const out: string[] = [];
    const emit =
      (prefix: string) =>
      (...args: unknown[]) =>
        out.push(prefix + args.map((a) => toDisplay(a)).join(" "));

    const consoleMock = {
      log: emit(""),
      info: emit("ℹ "),
      warn: emit("⚠ "),
      error: emit("✗ "),
      clear: () => {
        out.length = 0;
      },
    };

    // Wrap in an async IIFE so `await` works at the "top level" of the source.
    const body = `return (async function () {\n${run.join("\n")}\n})();`;

    setBusy(true);
    setStatus("running");
    setLines([]);

    try {
      const fn = new Function("console", body);
      const result = fn(consoleMock);

      Promise.resolve(result)
        .then((last) => {
          if (last !== undefined) out.push(`=> ${toDisplay(last)}`);
          settle(out, "done");
        })
        .catch((err) => {
          out.push(`Error: ${describeError(err)}`);
          settle(out, "error");
        });
    } catch (err) {
      // Synchronous failure from `new Function`, e.g. a syntax error.
      out.push(`Error: ${describeError(err)}`);
      settle(out, "error");
    }
  }

  return (
    <div className="dc-live">
      <div className="dc-live-code">
        {run.map((line, index) => (
          <code key={index}>{line === "" ? "\u00a0" : line}</code>
        ))}
      </div>
      <div className="dc-live-toolbar">
        <button
          type="button"
          className="dc-live-run"
          onClick={execute}
          disabled={busy}
        >
          {busy ? "Running…" : label}
        </button>
        <span className={`dc-live-status dc-live-status-${status}`}>
          {STATUS_LABEL[status]}
        </span>
      </div>
      <div className="dc-live-out">
        {lines.map((line, index) => {
          const isError =
            status === "error" ||
            line.startsWith("Error") ||
            line.startsWith("✗");
          return (
            <code
              key={index}
              className={isError ? "dc-line dc-line-err" : "dc-line"}
            >
              {line}
            </code>
          );
        })}
      </div>
    </div>
  );
}