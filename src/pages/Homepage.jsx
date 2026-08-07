import { Fragment, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { getProjectBySlug } from "../data/projects";
import { materials } from "../data/materials";
import { useReveal } from "../hooks/useReveal";
import logoWhite from "../assets/logos/scape-logo-white-new.png";

import lessingHero from "../assets/projects/lessing/hero.jpg";
import simonovaDims from "../assets/projects/simonova/dims.jpg";
import wentworthGreenWall from "../assets/projects/wentworth/greenwall.jpg";
import wagnerView1 from "../assets/projects/wagner/view1.jpg";

const FEATURED = [
  { slug: "boon-scape", tags: "Reed façade · Pergola · Outdoor kitchen" },
  { slug: "lessing-scape", tags: "Pool · Composite deck" },
  { slug: "wentworth-scape", tags: "Composite deck · Pergola · Lighting" },
];

const MOMENTS = [
  "Morning Coffee.",
  "Summer Evenings.",
  "Family Dinners.",
  "Birthday Parties.",
  "Quiet Sundays.",
  "Golden Hour.",
  "Children Running Barefoot.",
];

const PROCESS = [
  { n: "01", title: "Discover", desc: "Understanding the way you live." },
  { n: "02", title: "Design", desc: "Architecture first. Materials second." },
  { n: "03", title: "Build", desc: "Craftsmanship without compromise." },
  { n: "04", title: "Live", desc: "The best spaces become part of everyday life." },
];

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

export function Homepage() {
  const featured = FEATURED.map((f) => ({ ...getProjectBySlug(f.slug), tags: f.tags }));

  const heroParallaxRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (heroParallaxRef.current) {
          heroParallaxRef.current.style.transform = `translateY(${window.scrollY * 0.35}px)`;
        }
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroTitleReveal = useReveal();
  const philosophyReveal = useReveal();
  const quoteReveal = useReveal();
  const momentsReveal = useReveal();
  const ctaReveal = useReveal();

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      {/* 01 — Hero */}
      <section
        style={{
          position: "relative",
          height: "100vh",
          minHeight: 600,
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        <div
          ref={heroParallaxRef}
          style={{
            position: "absolute",
            top: "-12%",
            left: 0,
            right: 0,
            height: "124%",
            willChange: "transform",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${lessingHero})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              animation: "scape-kenburns 24s ease-in-out infinite alternate",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(18,18,18,0.35) 0%, rgba(18,18,18,0.15) 40%, rgba(18,18,18,0.55) 100%)",
          }}
        />
        <div style={{ position: "relative", padding: "0 64px 120px", maxWidth: 760 }}>
          <h1
            ref={heroTitleReveal}
            className="scape-reveal"
            style={{
              ...serif,
              color: "var(--warm-white)",
              fontSize: "clamp(48px, 7vw, 104px)",
              lineHeight: 1.02,
              fontWeight: 500,
              margin: "0 0 24px",
            }}
          >
            Escape
            <br />
            Begins at Home.
          </h1>
          <p style={{ color: "rgba(248,247,244,0.85)", fontSize: 18, lineHeight: 1.6, maxWidth: 440, margin: "0 0 40px" }}>
            We design and build extraordinary outdoor spaces that transform the way people live.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
            <Link
              to="/projects"
              style={{
                background: "var(--scape-yellow)",
                color: "var(--text-ink)",
                padding: "16px 32px",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              style={{ color: "var(--warm-white)", fontSize: 13, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Book a Design Consultation →
            </Link>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(248,247,244,0.7)",
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Scroll to Explore
        </div>
      </section>

      {/* 02 — Editorial split */}
      <section id="philosophy" className="scape-philosophy-section" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr" }}>
        <img
          src={simonovaDims}
          alt="SCAPE — outdoor architecture"
          className="scape-philosophy-img-desktop"
          style={{ width: "100%", height: 640, objectFit: "cover" }}
        />
        <div style={{ background: "var(--warm-white)", padding: "80px 64px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em", marginBottom: 24 }}>02</span>
          <h2 ref={philosophyReveal} className="scape-reveal" style={{ ...serif, fontSize: "clamp(32px, 3vw, 44px)", lineHeight: 1.15, fontWeight: 500, margin: "0 0 24px" }}>
            Outdoor Architecture.
            <br />
            Not Landscaping.
          </h2>
          <div style={{ width: 40, height: 1, background: "var(--scape-yellow)", marginBottom: 24 }} />
          <img
            src={simonovaDims}
            alt="SCAPE — outdoor architecture"
            className="scape-philosophy-img-mobile"
            style={{ width: "100%", objectFit: "cover" }}
          />
          <p style={{ fontSize: 15, color: "var(--text-ink)", margin: "0 0 16px" }}>Every project begins with one question.</p>
          <p style={{ ...serif, fontStyle: "italic", fontSize: 17, color: "var(--text-ink)", margin: "0 0 16px" }}>How do you want to live?</p>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-secondary-ed)", maxWidth: 400, margin: 0 }}>
            From timber decks and pergolas to pools, outdoor kitchens and complete landscapes, every element is designed as one
            architectural composition.
            <br />
            <br />
            Nothing added. Everything belongs.
          </p>
        </div>
      </section>

      {/* 03 — Large centered quote */}
      <section style={{ background: "var(--charcoal)", padding: "140px 48px", textAlign: "center" }}>
        <p
          ref={quoteReveal}
          className="scape-reveal"
          style={{
            ...serif,
            color: "var(--warm-white)",
            fontSize: "clamp(24px, 3vw, 38px)",
            lineHeight: 1.35,
            fontWeight: 400,
            maxWidth: 760,
            margin: "0 auto 24px",
          }}
        >
          We don't build outdoor spaces.
          <br />
          We build places people never want to leave.
        </p>
        <img src={logoWhite} alt="SCAPE" style={{ height: 100, margin: "0 auto" }} />
      </section>

      {/* 04 — Featured projects */}
      <section style={{ background: "var(--charcoal)", padding: "0 48px 120px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0 0 32px", borderBottom: "1px solid rgba(255,255,255,0.12)", marginBottom: 40 }}>
          <span style={{ color: "var(--text-secondary-ed)", fontSize: 12, letterSpacing: "0.08em" }}>04&nbsp;&nbsp;FEATURED PROJECTS</span>
          <Link to="/projects" style={{ color: "var(--warm-white)", fontSize: 13, borderBottom: "1px solid var(--scape-yellow)" }}>
            View all projects →
          </Link>
        </div>
        <div className="scape-featured-grid">
          {featured.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} style={{ position: "relative", display: "block", height: 520, overflow: "hidden" }}>
              <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(18,18,18,0) 55%, rgba(18,18,18,0.85) 100%)",
                }}
              />
              <div style={{ position: "absolute", left: 24, right: 24, bottom: 24 }}>
                <h4 style={{ ...serif, color: "var(--warm-white)", fontSize: 22, fontWeight: 500, margin: "0 0 4px" }}>{p.name}</h4>
                <p style={{ color: "var(--text-secondary-ed)", fontSize: 12, margin: "0 0 8px" }}>{p.location}</p>
                <p style={{ color: "rgba(248,247,244,0.75)", fontSize: 11, letterSpacing: "0.04em", margin: 0 }}>{p.tags}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 05 — Built for Moments */}
      <section className="scape-moments-section" style={{ background: "var(--text-ink)", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        <div style={{ padding: "120px 64px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 ref={momentsReveal} className="scape-reveal" style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 4vw, 56px)", lineHeight: 1.05, fontWeight: 500, margin: "0 0 16px" }}>
            Built for
            <br />
            Moments.
          </h2>
          <div style={{ width: 40, height: 1, background: "var(--scape-yellow)", marginBottom: 32 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {MOMENTS.map((m) => (
              <span key={m} style={{ ...serif, color: "rgba(248,247,244,0.8)", fontSize: 17, fontStyle: "italic" }}>
                {m}
              </span>
            ))}
          </div>
        </div>
        <img src={wentworthGreenWall} alt="Golden hour, SCAPE" className="scape-moments-img" style={{ width: "100%", height: "100%", minHeight: 480, objectFit: "cover" }} />
      </section>

      {/* 06 — Process */}
      <section id="process" style={{ background: "var(--warm-white)", padding: "80px 48px 64px" }}>
        <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em" }}>04&nbsp;&nbsp;THE PROCESS</span>
        <div className="scape-process-row">
          {PROCESS.map((step, i) => (
            <Fragment key={step.n}>
              <div className="scape-process-step">
                <span style={{ ...serif, fontSize: 32, color: "var(--text-secondary-ed)" }}>{step.n}</span>
                <div style={{ height: 2, background: "var(--scape-yellow)", width: "60%", margin: "16px 0" }} />
                <h4 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 6px" }}>{step.title}</h4>
                <p className="scape-process-desc" style={{ fontSize: 13, color: "var(--text-secondary-ed)", lineHeight: 1.5, margin: 0, maxWidth: 150 }}>{step.desc}</p>
              </div>
              {i < PROCESS.length - 1 && (
                <div className="scape-process-arrow" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 12 }}>
                  <span style={{ color: "var(--text-secondary-ed)", fontSize: 16 }}>→</span>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </section>

      {/* 07 — Materials */}
      <section id="materials" style={{ background: "var(--warm-white)", padding: "0 48px 96px" }}>
        <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em" }}>07&nbsp;&nbsp;MATERIALS</span>
        <div className="scape-materials-row">
          {materials.map((m) => (
            <div key={m.name}>
              <img src={m.image} alt={m.name} style={{ width: "100%", height: 300, objectFit: "cover", marginBottom: 12 }} />
              <span style={{ fontSize: 13, color: "var(--text-ink)" }}>{m.name}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <Link to="/materials" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-ink)" }}>
            Explore Materials &nbsp;→
          </Link>
        </div>
      </section>

      {/* 09 — Final CTA */}
      <section style={{ position: "relative", padding: "160px 48px", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${wagnerView1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(18,18,18,0.72)" }} />
        <div style={{ position: "relative" }}>
          <h2 ref={ctaReveal} className="scape-reveal" style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 500, margin: "0 0 16px" }}>
            Ready to Escape?
          </h2>
          <p style={{ color: "rgba(248,247,244,0.8)", fontSize: 16, margin: "0 0 40px" }}>
            Let's create an outdoor space you'll never want to leave.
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
        </div>
      </section>

      <style>{`
        @keyframes scape-kenburns {
          from { transform: scale(1); }
          to { transform: scale(1.08); }
        }

        .scape-featured-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .scape-materials-row {
          display: flex;
          gap: 16px;
          margin-top: 32px;
        }
        .scape-materials-row > div {
          flex: 1;
        }

        .scape-process-row {
          display: flex;
          align-items: flex-start;
          margin-top: 40px;
        }
        .scape-process-step {
          flex: 0 0 auto;
          min-width: 160px;
        }

        .scape-philosophy-img-mobile {
          display: none;
        }

        @media (max-width: 640px) {
          .scape-process-row {
            flex-direction: column;
            align-items: stretch;
            gap: 32px;
          }
          .scape-process-step {
            min-width: 0;
          }
          .scape-process-desc {
            max-width: none !important;
          }
          .scape-process-arrow {
            display: none;
          }

          .scape-philosophy-section {
            grid-template-columns: 1fr !important;
          }
          .scape-philosophy-img-desktop {
            display: none;
          }
          .scape-philosophy-img-mobile {
            display: block;
            height: 220px;
            margin-bottom: 24px;
          }

          .scape-moments-section {
            grid-template-columns: 1fr !important;
          }
          .scape-moments-img {
            min-height: 280px !important;
          }

          .scape-featured-grid {
            display: flex;
            overflow-x: auto;
            gap: 16px;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 8px;
          }
          .scape-featured-grid > a {
            flex: 0 0 82%;
            scroll-snap-align: start;
          }
          .scape-materials-row {
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 8px;
          }
          .scape-materials-row > div {
            flex: 0 0 140px;
            scroll-snap-align: start;
          }
        }
      `}</style>
    </div>
  );
}
