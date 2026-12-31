// LanguageLogo: a language's brand logo (simple-icons) on a tinted tile, or a
// short monogram tile when no accurate logo exists. Server-safe (no hooks).
//
// Logos whose brand color is near-black would vanish on the dark theme, so
// they switch to the foreground color in dark mode only.

import { getLanguageLogo, luminance } from '@/lib/language-logos';
import { cn } from '@/lib/utils';

const SIZES = {
  md: { tile: 'h-11 w-11 rounded-lg', icon: 'h-6 w-6', text: 'text-xs' },
  lg: { tile: 'h-14 w-14 rounded-2xl', icon: 'h-8 w-8', text: 'text-sm' },
} as const;

export default function LanguageLogo({
  languageKey,
  label,
  color,
  size = 'md',
  className,
}: {
  languageKey: string;
  label: string;
  /** Fallback brand color from the language meta (used for monograms). */
  color?: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const logo = getLanguageLogo(languageKey, label);
  const s = SIZES[size];

  if (logo.kind === 'monogram') {
    const bg = color || 'hsl(var(--primary))';
    // White text on light brand colors would fail contrast; use dark text there.
    const darkText = color ? luminance(color) > 0.4 : false;
    return (
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center font-bold tracking-tight shadow-sm',
          s.tile,
          s.text,
          darkText ? 'text-zinc-900' : 'text-white',
          className
        )}
        style={{ backgroundColor: bg }}
      >
        {logo.text}
      </span>
    );
  }

  const dark = luminance(logo.hex) < 0.08;
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center border border-border bg-card',
        s.tile,
        className
      )}
      style={{ backgroundImage: `linear-gradient(color-mix(in srgb, ${logo.hex} 12%, transparent), color-mix(in srgb, ${logo.hex} 12%, transparent))` }}
    >
      <svg
        viewBox="0 0 24 24"
        focusable="false"
        className={cn(s.icon, dark ? 'fill-[var(--logo)] dark:fill-foreground' : 'fill-[var(--logo)]')}
        style={{ ['--logo' as string]: logo.hex }}
      >
        <path d={logo.path} />
      </svg>
    </span>
  );
}
