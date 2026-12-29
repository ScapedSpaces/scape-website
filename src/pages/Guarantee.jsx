import { Link } from "react-router-dom";
import { useHeroScrollFade } from "../hooks/useHeroScrollFade";

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

const STANDARDS = ["Quality craftsmanship", "Thoughtful detailing", "Durable, long-lasting results"];

const NOT_COVERED = [
  "Normal wear and tear.",
  "Environmental or weather-related damage.",
  "Movement or changes in underlying structures or substrates.",
  "Pre-existing issues not addressed within the agreed scope.",
  "Third-party alterations after completion.",
];

export function Guarantee() {
  const heroFade = useHeroScrollFade();

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ background: "var(--charcoal)", padding: "180px var(--edge) 80px" }}>
        <div ref={heroFade}>
          <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em" }}>GUARANTEE</span>
          <h1 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 500, margin: "16px 0 24px", maxWidth: 640 }}>
            Built to be enjoyed for years to come.
          </h1>
          <p style={{ color: "rgba(248,247,244,0.75)", fontSize: 16, lineHeight: 1.7, maxWidth: 560, margin: 0 }}>
            At SCAPE, we take pride in crafting outdoor spaces that are built with intention, precision, and longevity in mind.
          </p>
        </div>
      </section>

      <section className="scape-guarantee-grid" style={{ padding: "96px var(--gutter)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", maxWidth: 1100, margin: "0 auto" }}>
        <div>
          <h2 style={{ ...serif, fontSize: 28, fontWeight: 500, margin: "0 0 16px" }}>Workmanship</h2>
          <div style={{ width: 40, height: 1, background: "var(--scape-yellow)", marginBottom: 16 }} />
          <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-secondary-ed)", margin: "0 0 16px" }}>
            We stand behind the quality of our work. All SCAPE installations carry a{" "}
            <strong style={{ color: "var(--text-ink)" }}>24-month workmanship guarantee</strong> from the date of completion.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-secondary-ed)", margin: 0 }}>
            Our guarantee covers workmanship carried out by SCAPE and ensures that your installation is completed to the
            highest standard.
          </p>
        </div>
        <div>
          <h2 style={{ ...serif, fontSize: 28, fontWeight: 500, margin: "0 0 16px" }}>Materials &amp; Products</h2>
          <div style={{ width: 40, height: 1, background: "var(--scape-yellow)", marginBottom: 16 }} />
          <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-secondary-ed)", margin: 0 }}>
            All materials and products used are supported by their respective{" "}
            <strong style={{ color: "var(--text-ink)" }}>manufacturer warranties</strong>. These warranties vary by product
            and will be honoured in accordance with the supplier's terms.
          </p>
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          .scape-guarantee-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>

      <section style={{ background: "var(--text-ink)", padding: "96px var(--edge)", textAlign: "center" }}>
        <span style={{ color: "var(--text-secondary-ed)", fontSize: 12, letterSpacing: "0.08em" }}>WHAT WE STAND BY</span>
        <div style={{ display: "flex", justifyContent: "center", gap: "64px", marginTop: 40, flexWrap: "wrap" }}>
          {STANDARDS.map((s) => (
            <p key={s} style={{ ...serif, color: "var(--warm-white)", fontSize: 20, fontWeight: 400, margin: 0, maxWidth: 220 }}>
              {s}
            </p>
          ))}
        </div>
        <p style={{ color: "rgba(248,247,244,0.6)", fontSize: 14, maxWidth: 480, margin: "48px auto 0" }}>
          We design and build with the expectation that your space will be enjoyed for years to come.
        </p>
      </section>

      <section style={{ padding: "96px var(--gutter)", maxWidth: 720, margin: "0 auto" }}>
        <h2 style={{ ...serif, fontSize: 24, fontWeight: 500, margin: "0 0 16px" }}>What's not covered</h2>
        <div style={{ width: 40, height: 1, background: "var(--scape-yellow)", marginBottom: 24 }} />
        <p style={{ fontSize: 15, color: "var(--text-secondary-ed)", lineHeight: 1.7, margin: "0 0 24px" }}>
          As with all outdoor environments, certain factors fall outside of our control. This guarantee does not extend to:
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {NOT_COVERED.map((item) => (
            <div key={item} style={{ display: "flex", gap: "12px", fontSize: 15, color: "var(--text-secondary-ed)" }}>
              <span style={{ color: "var(--scape-yellow)" }}>—</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--charcoal)", padding: "120px var(--edge)", textAlign: "center" }}>
        <h2 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 500, lineHeight: 1.4, margin: "0 0 16px", maxWidth: 620, marginLeft: "auto", marginRight: "auto" }}>
          Should anything arise within the guarantee period, we'll review and, where applicable, take care of it with the
          same level of attention and pride that went into building your space.
        </h2>
        <p style={{ ...serif, fontStyle: "italic", color: "var(--scape-yellow)", fontSize: 16, margin: "24px 0 40px" }}>
          Because at SCAPE, we don't just build spaces — we build places that feel good to live in.
        </p>
        <Link
          to="/contact"
          style={{
            display: "inline-block",
            background: "var(--scape-yellow)",
            color: "var(--text-ink)",
            padding: "16px 32px",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Start Your Project →
        </Link>
      </section>
    </div>
  );
}
