// Brand: logo mark + wordmark, shared by the navbar, mobile drawer and footer.

import Link from 'next/link';
import { CodeXml } from 'lucide-react';

import { cn } from '@/lib/utils';

export default function Brand({
  onClick,
  className,
}: {
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="DevLearn home"
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-lg font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm"
      >
        <CodeXml className="h-[18px] w-[18px]" />
      </span>
      <span className="text-lg">
        Dev<span className="text-primary">Learn</span>
      </span>
    </Link>
  );
}
