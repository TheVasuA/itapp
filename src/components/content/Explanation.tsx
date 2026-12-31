// Explanation: a rich, structured explanation panel for a concept
// (heading, intro, then highlighted key points).

import { Check, Lightbulb } from 'lucide-react';

import type { Explanation as ExplanationType } from '@/lib/types';
import { cn } from '@/lib/utils';
import InlineText from './InlineText';

export default function Explanation({
  explanation,
  className,
}: {
  explanation?: ExplanationType;
  className?: string;
}) {
  if (!explanation) return null;
  const { heading, intro, points } = explanation;
  const hasPoints = Array.isArray(points) && points.length > 0;
  if (!heading && !intro && !hasPoints) return null;

  return (
    <div className={cn('my-5 rounded-xl border border-border bg-muted/40 p-5', className)}>
      {heading ? (
        <h3 className="flex items-center gap-2 text-base font-semibold">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-secondary/25 text-foreground">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
          </span>
          {heading}
        </h3>
      ) : null}

      {intro ? (
        <p className={cn('text-[15px] leading-7 text-foreground/90', heading && 'mt-3')}>
          <InlineText text={intro} />
        </p>
      ) : null}

      {hasPoints ? (
        <ul className="mt-4 grid gap-3">
          {points!.map((pt, i) => (
            <li key={i} className="flex gap-3 text-sm leading-6">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary"
              >
                <Check className="h-3 w-3" />
              </span>
              <span>
                {pt.term ? (
                  <strong className="font-semibold text-foreground">
                    {pt.term}
                    {pt.detail ? ': ' : ''}
                  </strong>
                ) : null}
                {pt.detail ? (
                  <span className="text-muted-foreground">
                    <InlineText text={pt.detail} />
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
