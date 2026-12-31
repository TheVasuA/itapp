import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import { BROWSE_ALL } from "@/lib/cheatsheet-constants";

/** Closing banner: "Start Learning Today" plus the decorative code snippet. */
export default function CallToAction() {
  return (
    <section className="dc-section dc-cta" aria-labelledby="dc-cta-title">
      <div className="dc-container">
        <div className="dc-cta-inner">
          <span className="dc-cta-icon">
            <Rocket size={20} strokeWidth={2.1} aria-hidden="true" />
          </span>

          <div className="dc-cta-text">
            <h2 className="dc-cta-title" id="dc-cta-title">
              Start Learning Today
            </h2>
            <p className="dc-cta-copy">
              Explore cheat sheets, boost your skills, and become a better
              developer.
            </p>
          </div>

          <Link href={BROWSE_ALL} className="dc-cta-btn">
            Browse All Cheat Sheets
            <ArrowRight size={15} strokeWidth={2.4} aria-hidden="true" />
          </Link>

          <pre className="dc-cta-code" aria-hidden="true">
            <i>const</i> success = {"{"}
            {"\n"}  learn: <b>true</b>,{"\n"}  build: <b>true</b>,{"\n"}  grow:{" "}
            <b>true</b>
            {"\n"}
            {"}"};
          </pre>
        </div>
      </div>
    </section>
  );
}
