import Link from "next/link";
import { LogoMarkIcon } from "@/components/cheatsheet/icons/BrandIcons";

/** The DevCheet wordmark, used by both the header and the footer. */
export default function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      className="dc-logo"
      aria-label="DevCheet home"
      onClick={onNavigate}
    >
      <span className="dc-logo-mark" aria-hidden="true">
        <LogoMarkIcon />
      </span>
      <span className="dc-logo-text">
        <span className="dc-logo-name">
          Dev<b>Cheet</b>
        </span>
        <span className="dc-logo-tag">Quick Reference for Developers</span>
      </span>
    </Link>
  );
}
