import Link from "next/link";
import Logo from "./Logo";
import {
  GithubIcon,
  LinkedinIcon,
  TelegramIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/cheatsheet/icons/BrandIcons";
import { CHEAT_SHEETS } from "@/lib/data/cheat-sheets";
import { ABOUT_ANCHOR, GITHUB_URL } from "@/lib/cheatsheet-constants";

/* Site footer, rendered on every route by app/layout.tsx. It also carries the
   #about anchor that the header's About link points at. */

const LINKS: { label: string; href: string | null }[] = [
  { label: "Home", href: "/" },
  ...CHEAT_SHEETS.map((sheet) => ({ label: sheet.name, href: sheet.href })),
  { label: "Tools", href: "/cheatsheets/tools" },
  { label: "Blog", href: null },
];

const SOCIALS = [
  { label: "X", href: "https://x.com", Icon: XIcon },
  { label: "YouTube", href: "https://www.youtube.com", Icon: YoutubeIcon },
  { label: "Telegram", href: "https://telegram.org", Icon: TelegramIcon },
] as const;

export default function SiteFooter({ year }: { year: number }) {
  return (
    <footer className="dc-footer" id={ABOUT_ANCHOR}>
      <div className="dc-container dc-footer-inner">
        <Logo />

        <nav className="dc-footer-links" aria-label="Footer navigation">
          {LINKS.map((link) =>
            link.href === null ? (
              <span
                key={link.label}
                className="dc-footer-link"
                aria-disabled="true"
                title="Coming soon"
              >
                {link.label}
              </span>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="dc-footer-link"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="dc-footer-end">
          <div className="dc-socials">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                className="dc-social"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
          <p className="dc-footer-legal">
            © {year} DevCheet. All rights reserved.
            <span>Code · Learn · Grow</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
