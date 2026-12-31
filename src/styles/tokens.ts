// Design tokens: canonical green -> yellow palette (HSL channel values).
//
// Single source of truth for the brand color tokens. The same values are
// declared as CSS variables in `src/app/globals.css` (`:root` for light,
// `.dark` for dark) using the shadcn/ui token names, and Tailwind
// (`tailwind.config.js`) maps `theme.extend.colors` to them via
// `hsl(var(--token))`. Keep both files in sync.
//
// Brand pairing: primary = green, accent/secondary = yellow. Yellow surfaces use
// a DARK foreground so text meets WCAG AA (yellow + white text fails AA).
//
// Values are HSL channel strings ("H S% L%") so they slot into
// `hsl(var(--token))`.

/** Map of shadcn token name -> HSL channel string ("H S% L%"). */
export type ThemeTokens = Record<string, string>;

/** Light theme tokens (mirrors `:root` in globals.css). */
export const lightTokens: ThemeTokens = {
  background: '0 0% 100%',
  foreground: '160 20% 9%',
  card: '0 0% 100%',
  'card-foreground': '160 20% 9%',
  popover: '0 0% 100%',
  'popover-foreground': '160 20% 9%',
  primary: '142 72% 29%', // brand green, ~5:1 with white text
  'primary-foreground': '0 0% 100%',
  secondary: '48 96% 53%', // warm yellow
  'secondary-foreground': '36 50% 12%',
  accent: '48 96% 53%',
  'accent-foreground': '36 50% 12%',
  muted: '150 12% 96%',
  'muted-foreground': '155 8% 38%',
  border: '150 10% 90%',
  input: '150 10% 86%',
  ring: '142 72% 29%',
  destructive: '0 72% 48%',
  'destructive-foreground': '0 0% 100%',
};

/** Dark theme tokens (mirrors `.dark` in globals.css). */
export const darkTokens: ThemeTokens = {
  background: '160 20% 5%',
  foreground: '150 10% 94%',
  card: '160 16% 8%',
  'card-foreground': '150 10% 94%',
  popover: '160 16% 8%',
  'popover-foreground': '150 10% 94%',
  primary: '142 69% 58%', // brighter green for dark backgrounds
  'primary-foreground': '150 50% 6%',
  secondary: '45 93% 55%',
  'secondary-foreground': '40 60% 8%',
  accent: '45 93% 55%',
  'accent-foreground': '40 60% 8%',
  muted: '160 12% 13%',
  'muted-foreground': '150 8% 66%',
  border: '160 12% 17%',
  input: '160 12% 21%',
  ring: '142 69% 58%',
  destructive: '0 63% 50%',
  'destructive-foreground': '0 0% 100%',
};

/** Border-radius baseline. Mirrors `--radius` in globals.css. */
export const radius = '0.75rem';

export default { lightTokens, darkTokens, radius };
