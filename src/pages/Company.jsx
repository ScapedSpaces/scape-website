import { Link } from "react-router-dom";
import { NobleConstellationLogo } from "../components/NobleConstellationLogo";
import { useParallax } from "../hooks/useParallax";
import { useHeroScrollFade } from "../hooks/useHeroScrollFade";
import { useReveal } from "../hooks/useReveal";
import wentworthPatio from "../assets/projects/wentworth/patio.jpg";

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

export function Company() {
  const parallaxRef = useParallax();
  const heroFade = useHeroScrollFade();
  const heroReveal = useReveal();

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ position: "relative", height: "70vh", minHeight: 480, overflow: "hidden" }}>
        <div ref={parallaxRef} style={{ position: "absolute", top: "-12%", left: 0, right: 0, height: "124%", willChange: "transform" }}>
          <img src={wentworthPatio} alt="SCAPE" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, background: "rgba(18,18,18,0.45)" }} />
        <div ref={heroFade} style={{ position: "absolute", left: 48, right: 48, bottom: 64, maxWidth: 760 }}>
          <div ref={heroReveal} className="scape-reveal">
            <span style={{ color: "var(--scape-yellow)", fontSize: 12, letterSpacing: "0.08em" }}>COMPANY</span>
            <h1 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 500, margin: "16px 0 0" }}>
              Outdoor architecture
              <br />
              for modern living.
            </h1>
          </div>
        </div>
      </section>

      <section style={{ padding: "120px var(--edge)", display: "flex", justifyContent: "center" }}>
        <p style={{ ...serif, fontSize: "clamp(22px, 2.5vw, 30px)", lineHeight: 1.5, fontWeight: 400, maxWidth: 780, textAlign: "center", margin: 0 }}>
          SCAPE is not a landscaping company. We design and build exceptional outdoor architecture — work that sits somewhere
          between architecture, landscape architecture, luxury construction, and lifestyle design. We create outdoor
          environments that become the favourite room of the home.
        </p>
      </section>

      <section style={{ background: "var(--text-ink)", padding: "120px var(--edge)", textAlign: "center" }}>
        <span style={{ color: "var(--text-secondary-ed)", fontSize: 12, letterSpacing: "0.08em" }}>BRAND PROMISE</span>
        <h2 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 500, margin: "20px 0 32px" }}>
          Built for Moments.
        </h2>
        <p style={{ ...serif, fontStyle: "italic", color: "rgba(248,247,244,0.8)", fontSize: 18, lineHeight: 1.8, maxWidth: 480, margin: "0 auto" }}>
          We don't build patios. We build where birthdays happen. Where wine is shared. Where children grow up. Where people
          escape without leaving home.
        </p>
      </section>

      <section style={{ padding: "96px var(--edge)", textAlign: "center" }}>
        <p style={{ fontSize: 16, color: "var(--text-secondary-ed)", margin: 0 }}>
          Every installation carries our 24-month workmanship guarantee.{" "}
          <Link to="/guarantee" style={{ color: "var(--text-ink)", textDecoration: "underline" }}>
            Read our guarantee →
          </Link>
        </p>
      </section>

      <section style={{ background: "var(--charcoal)", padding: "96px var(--edge)", textAlign: "center" }}>
        <p style={{ color: "rgba(248,247,244,0.6)", fontSize: 14, margin: "0 0 24px" }}>SCAPE is proudly part of</p>
        <NobleConstellationLogo size="lg" showTagline />
      </section>

      <section style={{ background: "var(--charcoal)", padding: "120px var(--edge)", textAlign: "center" }}>
        <h2 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 500, margin: "0 0 32px" }}>
          Ready to Escape?
        </h2>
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
