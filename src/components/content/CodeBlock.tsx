'use client';

// CodeBlock: source code on a near-black surface with a header bar and a copy
// button.
//
// The near-black surface is the one documented exception to the CSS-variable
// token rule (it stays dark in both themes for readability). On copy success
// it writes the EXACT `code` string to the clipboard and drives the
// single-active-copy feedback through uiSlice. On failure (rejection or no
// Clipboard API) it selects the text and shows a manual-copy hint WITHOUT
// touching the store.

import { useRef, useState, useEffect, useCallback } from 'react';
import { Check, Copy } from 'lucide-react';

import { setCopied, clearCopied } from '@/store/slices/uiSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { cn } from '@/lib/utils';

const COPY_FEEDBACK_MS = 2000;

let counter = 0;
function nextId() {
  counter += 1;
  return `codeblock-${counter}`;
}

export interface CodeBlockProps {
  code: string;
  lang?: string;
  blockId?: string;
  /** Header label; defaults to the language hint. */
  title?: string;
  className?: string;
}

export default function CodeBlock({ code, lang, blockId, title, className }: CodeBlockProps) {
  const idRef = useRef<string | null>(blockId || null);
  if (!idRef.current) idRef.current = nextId();
  const id = idRef.current;

  const dispatch = useAppDispatch();
  const copiedBlockId = useAppSelector((state) => state.ui.copiedBlockId);
  const isCopied = copiedBlockId === id;

  const preRef = useRef<HTMLPreElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const selectText = useCallback(() => {
    const node = preRef.current;
    if (!node || typeof window === 'undefined') return;
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    selection.removeAllRanges();
    selection.addRange(range);
  }, []);

  const showManualHint = () => {
    selectText();
    setShowHint(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setShowHint(false), COPY_FEEDBACK_MS);
  };

  const handleCopy = async () => {
    const clipboard = typeof navigator !== 'undefined' ? navigator.clipboard : null;

    if (!clipboard || typeof clipboard.writeText !== 'function') {
      showManualHint(); // Clipboard API unavailable; store unchanged.
      return;
    }

    try {
      await clipboard.writeText(code);
      dispatch(setCopied(id));
      setShowHint(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        dispatch(clearCopied());
      }, COPY_FEEDBACK_MS);
    } catch {
      showManualHint(); // Write rejected; store unchanged.
    }
  };

  const label = title || lang;

  return (
    <div
      className={cn(
        'relative my-4 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-sm',
        className
      )}
    >
      {/* Header bar */}
      <div className="flex h-11 items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/70 pl-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </span>
          {label ? (
            <span className="truncate font-mono text-xs text-zinc-400">{label}</span>
          ) : null}
        </div>

        <div className="flex items-center">
          {showHint && !isCopied && (
            <span className="mr-1 text-xs font-medium text-yellow-300">Press Ctrl+C to copy</span>
          )}
          <button
            type="button"
            onClick={handleCopy}
            aria-label={isCopied ? 'Copied' : 'Copy code'}
            className="inline-flex h-11 items-center gap-1.5 px-4 text-xs font-medium text-zinc-300 motion-safe:transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            {isCopied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span aria-hidden="true">{isCopied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Screen-reader announcement for copy feedback */}
      <span role="status" className="sr-only">
        {isCopied ? 'Copied!' : showHint ? 'Press Ctrl+C to copy' : ''}
      </span>

      {/* Code surface: monospaced, scrolls horizontally inside its own box */}
      <pre
        ref={preRef}
        className="overflow-x-auto p-4 text-[13px] leading-6 text-zinc-100 [tab-size:2]"
      >
        <code className="font-mono" data-lang={lang}>
          {code}
        </code>
      </pre>
    </div>
  );
}
