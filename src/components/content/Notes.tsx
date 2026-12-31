// Notes: the explanatory prose that follows a concept's code block.
// String children get inline `code` rendering via InlineText.

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import InlineText from './InlineText';

export default function Notes({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn('my-4 text-[15px] leading-7 text-foreground', className)}>
      {typeof children === 'string' ? <InlineText text={children} /> : children}
    </p>
  );
}
