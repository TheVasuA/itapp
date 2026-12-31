/* Small inline brand/social glyphs.

   lucide-react v1 dropped its brand icons, so these are hand-written and
   drawn with `currentColor` (the GitHub path is the one that used to ship in
   public/github.svg). The rest are deliberately simple geometric marks
   rather than pixel-exact brand artwork — swap in official SVGs if you need
   the real logos. */

type IconProps = {
  size?: number;
  className?: string;
};

function base(size: number) {
  return { width: size, height: size, "aria-hidden": true } as const;
}

export function GithubIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      {...base(size)}
      className={className}
      viewBox="0 0 32 32"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M16 4C9.371 4 4 9.371 4 16c0 5.301 3.438 9.801 8.207 11.387.601.109.82-.258.82-.579 0-.285-.011-1.039-.015-2.039-3.34.723-4.043-1.609-4.043-1.609-.547-1.387-1.332-1.758-1.332-1.758-1.09-.742.082-.727.082-.727 1.203.086 1.836 1.235 1.836 1.235 1.07 1.836 2.808 1.304 3.492 1 .109-.778.421-1.305.761-1.606-2.664-.301-5.465-1.332-5.465-5.929 0-1.313.469-2.383 1.235-3.223-.121-.301-.535-1.524.117-3.176 0 0 1.008-.32 3.301 1.231A11.6 11.6 0 0 1 16 9.805c1.02.004 2.047.136 3.004.402 2.293-1.551 3.297-1.231 3.297-1.231.656 1.652.246 2.875.121 3.176.77.84 1.231 1.91 1.231 3.223 0 4.609-2.805 5.621-5.477 5.922.43.367.813 1.101.813 2.218 0 1.606-.012 2.899-.012 3.293 0 .321.215.696.824.579C24.566 25.797 28 21.301 28 16c0-6.629-5.371-12-12-12Z"
      />
    </svg>
  );
}

export function LinkedinIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      {...base(size)}
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9.5h3V19Zm-1.5-11a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.1c0-1.2-.5-1.9-1.5-1.9-1.1 0-1.7.75-1.7 1.9V19h-3V9.5h2.9v1.3a3.3 3.3 0 0 1 2.8-1.5c2 0 3.5 1.25 3.5 4V19Z" />
    </svg>
  );
}

export function XIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      {...base(size)}
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17.53 3h3.02l-6.6 7.54L21.9 21h-6.06l-4.29-5.6L6.4 21H3.37l7.06-8.06L2.6 3h6.2l3.9 5.16L17.53 3Zm-1.06 16.2h1.67L7.6 4.72H5.8l10.67 14.48Z" />
    </svg>
  );
}

export function YoutubeIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      {...base(size)}
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.2 22 12 22 12s0-3.2-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

export function TelegramIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      {...base(size)}
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M21.7 3.3a1 1 0 0 0-1.05-.16L2.9 10.3c-.86.34-.8 1.6.09 1.86l4.2 1.24 1.6 4.94c.26.8 1.3.97 1.8.3l2.28-3.06 4.2 3.1c.6.44 1.46.14 1.65-.58l3.2-13.7a1 1 0 0 0-.22-.9ZM9.6 13.2l8.05-5.2-6.4 6.1a1 1 0 0 0-.3.6l-.24 2-1.1-3.5Z" />
    </svg>
  );
}

/** The `</>` mark in the DevCheet logo. */
export function LogoMarkIcon({ size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 17-5-5 5-5" />
      <path d="m15 7 5 5-5 5" />
    </svg>
  );
}

/** Three-bar menu button glyph (lucide v1 renamed its `Menu` icon). */
export function HamburgerIcon({ size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
