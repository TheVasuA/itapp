import { FEATURES } from "@/lib/data/features";

/** The four-up "why DevCheet" strip. */
export default function Features() {
  return (
    <section className="dc-section dc-features" aria-label="Why DevCheet">
      <div className="dc-container">
        <div className="dc-features-inner">
          {FEATURES.map(({ icon: Icon, name, copy }) => (
            <div className="dc-feature" key={name}>
              <span className="dc-feature-icon">
                <Icon size={17} strokeWidth={2.3} aria-hidden="true" />
              </span>
              <div>
                <p className="dc-feature-name">{name}</p>
                <p className="dc-feature-copy">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
