import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { getProjectBySlug } from "../data/projects";
import { materialPartners } from "../data/services";
import { CtaBand } from "../components/CtaBand";
import { LoopVideo } from "../components/LoopVideo";
import { useReveal } from "../hooks/useReveal";
import { useHeroScrollFade } from "../hooks/useHeroScrollFade";
import { useCardParallax } from "../hooks/useCardParallax";
import { useDocumentHead } from "../hooks/useDocumentHead";
import logoWhite from "../assets/logos/scape-logo-white-new.png";

import lessingHero from "../assets/projects/lessing/hero.jpg";
import simonovaDims from "../assets/projects/simonova/dims.jpg";
import wentworthGreenWall from "../assets/projects/wentworth/greenwall.jpg";
import wagnerView1 from "../assets/projects/wagner/view1.jpg";
import deckTile from "../assets/projects/gray/deck-dining.jpg";
import pergolaTile from "../assets/projects/lawrenson/courtyard.jpg";
import lightingTile from "../assets/services/lightscape/2.jpg";

import knightPool from "../assets/projects/knight/pool.jpg";

import apexImg from "../assets/eva-last/decking/apex.jpg";
import lifespanImg from "../assets/eva-last/pergola/lifespan-beach.jpg";
import rapidrailImg from "../assets/eva-last/products/rapidrail.jpg";
import vistacladImg from "../assets/eva-last/products/vistaclad.jpg";
import tierImg from "../assets/eva-last/products/tier.jpg";
import acousticImg from "../assets/eva-last/products/revive-acoustic.jpg";

const FEATURED = [
  { slug: "wenlock-scape", tags: "Composite deck · Pool · Entrance" },
  { slug: "moller-scape", tags: "Composite deck · Lighting" },
  { slug: "boon-scape", tags: "Reed façade · Pergola · Outdoor kitchen" },
];

const TRIO = [
  {
    to: "/decking",
    label: "Decking",
    title: "Decking",
    text: "Composite decks designed around how you live: board direction, edges, steps and pool surrounds.",
    note: "Explore deck design",
    image: deckTile,
    alt: "A timber deck with a dining table and a plunge pool",
  },
  {
    to: "/pergolas",
    label: "Pergolas",
    title: "Pergolas",
    text: "Aluminium-core Lifespan beams that look like timber and never need repainting.",
    note: "Explore pergolas",
    image: pergolaTile,
    alt: "A composite pergola and slatted screen over a dining deck",
  },
  {
    to: "/lighting",
    label: "Lighting",
    title: "Lighting",
    text: "Warm LED under the deck edge and along the beams, with smart scheduling.",
    note: "Explore lighting",
    image: lightingTile,
    alt: "A lit plunge pool deck at night",
  },
];

const RANGE = [
  { label: "Decking", sub: "Apex PLUS, Infinity, Eva-tech", image: apexImg, to: "/decking" },
  { label: "Pergola beams", sub: "Lifespan", image: lifespanImg, to: "/pergolas" },
  { label: "Railing", sub: "RapidRail", image: rapidrailImg, to: "/products#pergolas" },
  { label: "Wall cladding", sub: "VistaClad and Revive", image: vistacladImg, to: "/products#cladding" },
  { label: "Flooring", sub: "TIER", image: tierImg, to: "/products#interiors" },
  { label: "Acoustic panels", sub: "Revive", image: acousticImg, to: "/products#interiors" },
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

const MATERIAL_POINTS = [
  { title: "Capped surfaces", text: "A polymer cap protects the board against fading, scratches and stains." },
  { title: "Hidden fixings", text: "Stainless clips keep the surface clean, so the design reads without a screw in sight." },
  { title: "Long warranties", text: "Up to 30 years from Eva-Last, plus our own 24-month workmanship guarantee." },
];

const serif = { fontFamily: "var(--font-family-editorial-serif)" };

function FeaturedProjectCard({ p }) {
  const parallaxRef = useCardParallax();
  return (
    <Link
      to={`/projects/${p.slug}`}
      viewTransition
      className="scape-card"
      style={{ position: "relative", display: "block", height: 520, overflow: "hidden" }}
    >
      <div className="scape-card-media" style={{ position: "absolute", inset: 0 }}>
        <img ref={parallaxRef} src={p.image} alt={p.name} />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(18,18,18,0) 55%, rgba(18,18,18,0.85) 100%)",
        }}
      />
      <div className="scape-card-info" style={{ position: "absolute", left: 24, right: 24, bottom: 24 }}>
        <h4 style={{ ...serif, color: "var(--warm-white)", fontSize: 22, fontWeight: 500, margin: "0 0 4px" }}>{p.name}</h4>
        <p style={{ color: "rgba(248,247,244,0.6)", fontSize: 12, margin: "0 0 8px" }}>{p.location}</p>
        <p style={{ color: "rgba(248,247,244,0.75)", fontSize: 11, letterSpacing: "0.04em", margin: 0 }}>{p.tags}</p>
      </div>
    </Link>
  );
}

export function Homepage() {
  useDocumentHead({
    title: "SCAPE — Built for Moments.",
    description:
      "SCAPE is a premium outdoor design and build studio: composite deck design, pergolas, lighting and landscaping using smart, long-life materials.",
  });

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
  const heroFade = useHeroScrollFade();
  const materialReveal = useReveal();
  const philosophyReveal = useReveal();
  const quoteReveal = useReveal();
  const rangeReveal = useReveal();
  const momentsReveal = useReveal();

  return (
    <div className="sx">
      {/* 01 — Hero */}
      <section className="sx-hero sx-hero--tall">
        <div
          ref={heroParallaxRef}
          className="sx-hero__media"
          style={{ top: "-12%", bottom: "auto", height: "124%", willChange: "transform" }}
        >
          <img src={lessingHero} alt="A composite deck wrapping a swimming pool" className="sx-kenburns" fetchPriority="high" />
        </div>
        <div className="sx-hero__scrim" />
        <div ref={heroFade} className="sx-hero__body" style={{ paddingBottom: "clamp(80px, 11vw, 150px)" }}>
          <h1 ref={heroTitleReveal} className="sx-h1 scape-reveal" style={{ fontSize: "clamp(48px, 7vw, 104px)" }}>
            Escape
            <br />
            Begins at Home.
          </h1>
          <p className="sx-lead">Premium outdoor design and build. Composite decks, pergolas and light, composed as one space.</p>
          <div className="sx-actions">
            <Link className="sx-btn" to="/projects">
              View our projects
            </Link>
            <Link className="sx-btn sx-btn--ghost" to="/contact">
              Discuss your design
            </Link>
          </div>
        </div>
      </section>

      {/* Latest project */}
      <section className="sx-split sx-split--dark" style={{ background: "var(--text-ink)" }}>
        <div className="sx-split__media">
          <img src={knightPool} alt="Composite deck around a plunge pool, Knight Scape" loading="lazy" />
        </div>
        <div className="sx-split__body">
          <span className="sx-eyebrow" style={{ margin: 0 }}>
            Latest project
          </span>
          <h2 className="sx-h2">Knight Scape, Stellenbosch.</h2>
          <div className="sx-rule" style={{ margin: 0 }} />
          <p className="sx-lead">
            A courtyard designed as one outdoor room: composite decking in Riverstone Cream, a framed plunge pool and layered planting.
          </p>
          <div className="sx-actions">
            <Link className="sx-btn" to="/projects/knight-scape" viewTransition>
              See the project
            </Link>
          </div>
        </div>
      </section>

      {/* 06 — Featured projects */}
      <section className="sx-sec sx-sec--dark">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: 16,
            flexWrap: "wrap",
            paddingBottom: 32,
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            marginBottom: 40,
          }}
        >
          <span className="sx-eyebrow" style={{ margin: 0 }}>
            Featured projects
          </span>
          <Link to="/projects" className="sx-link">
            View all projects →
          </Link>
        </div>
        <div className="scape-featured-grid">
          {featured.map((p) => (
            <FeaturedProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* 02 — Decking / Pergolas / Lighting, edge to edge */}
      <section className="sx-tri" aria-label="What we build">
        {TRIO.map((t) => (
          <Link key={t.to} to={t.to} className="sx-tri__item">
            <img src={t.image} alt={t.alt} loading="lazy" />
            <div className="sx-tri__scrim" />
            <div className="sx-tri__body">
              <span className="sx-eyebrow" style={{ margin: 0 }}>
                {t.label}
              </span>
              <h2 className="sx-h2">{t.title}</h2>
              <p>{t.text}</p>
              <span className="sx-tri__price">{t.note} →</span>
            </div>
          </Link>
        ))}
      </section>

      {/* In motion */}
      <section className="sx-sec sx-sec--dark scape-motion" style={{ paddingTop: 0 }}>
        <LoopVideo {...getProjectBySlug("britt-scape").videos[0]} />
        <div>
          <span className="sx-eyebrow">In motion</span>
          <h2 className="sx-h2">Britt Scape, Flamingo Vlei.</h2>
          <div className="sx-rule" />
          <p className="sx-lead">Deck, counters and cupboards in one composite material, around the water and the fire.</p>
          <div className="sx-actions" style={{ marginTop: 28 }}>
            <Link className="sx-btn" to="/projects/britt-scape" viewTransition>
              See the project
            </Link>
          </div>
        </div>
      </section>

      {/* Smart materials */}
      <section className="sx-sec sx-sec--dark">
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">Smart materials</span>
            <h2 ref={materialReveal} className="sx-h2 scape-reveal">
              Designed once. Beautiful for years.
            </h2>
          </div>
          <p className="sx-lead" style={{ maxWidth: "46ch" }}>
            We specify engineered bamboo composite because it holds its line and colour in sun and around water, with no sanding, oiling or
            sealing.
          </p>
        </div>
        <div className="sx-steps">
          {MATERIAL_POINTS.map((m, i) => (
            <div className="sx-step" key={m.title}>
              <span className="sx-step__n">{String(i + 1).padStart(2, "0")}</span>
              <div className="sx-step__bar" />
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
        <div className="sx-actions" style={{ marginTop: 40 }}>
          <Link className="sx-link" to="/decking">
            Composite deck design →
          </Link>
        </div>
      </section>

      {/* 04 — Editorial split */}
      <section id="philosophy" className="sx-split" style={{ background: "var(--warm-white)" }}>
        <div className="sx-split__media">
          <img src={simonovaDims} alt="SCAPE — outdoor architecture" loading="lazy" />
        </div>
        <div className="sx-split__body">
          <span className="sx-eyebrow" style={{ margin: 0 }}>
            Our approach
          </span>
          <h2 ref={philosophyReveal} className="sx-h2 scape-reveal">
            Outdoor Architecture.
            <br />
            Not Landscaping.
          </h2>
          <div className="sx-rule" style={{ margin: 0 }} />
          <p style={{ fontSize: 15, margin: 0 }}>Every project begins with one question.</p>
          <p style={{ ...serif, fontStyle: "italic", fontSize: 17, margin: 0 }}>How do you want to live?</p>
          <p className="sx-lead" style={{ fontSize: 15, maxWidth: 420 }}>
            From timber decks and pergolas to pools, outdoor kitchens and complete landscapes, every element is designed as one
            architectural composition.
            <br />
            <br />
            Nothing added. Everything belongs.
          </p>
        </div>
      </section>

      {/* 05 — Large centred quote */}
      <section className="sx-sec sx-sec--dark" style={{ textAlign: "center", paddingBlock: "clamp(80px, 11vw, 140px)" }}>
        <p
          ref={quoteReveal}
          className="scape-reveal"
          style={{
            ...serif,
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

      {/* 07 — Built with */}
      <section className="sx-sec sx-sec--dark" style={{ paddingBottom: "clamp(56px, 7vw, 88px)", textAlign: "center" }}>
        <span className="sx-eyebrow">Built with</span>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px 56px", flexWrap: "wrap" }}>
          {Object.values(materialPartners).map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...serif, fontSize: 22, fontWeight: 500, color: "rgba(248,247,244,0.75)", letterSpacing: "0.02em" }}
            >
              {p.name}
            </a>
          ))}
        </div>
      </section>

      {/* 08 — The Eva-Last range */}
      <section className="sx-sec sx-sec--flush" style={{ paddingBottom: 0 }}>
        <div className="sx-head" style={{ paddingInline: "var(--edge)" }}>
          <div>
            <span className="sx-eyebrow">Products</span>
            <h2 ref={rangeReveal} className="sx-h2 scape-reveal">
              The Eva-Last range.
            </h2>
            <div className="sx-rule" />
            <p className="sx-lead">Decking, pergola beams, railing, cladding, flooring and acoustic panels, all in sustainable bamboo composite.</p>
          </div>
          <Link to="/products" className="sx-link">
            See every product →
          </Link>
        </div>
        <div className="sx-range">
          {RANGE.map((r) => (
            <Link key={r.label} to={r.to}>
              <img src={r.image} alt={r.label} loading="lazy" />
              <div className="sx-range__scrim" />
              <div className="sx-range__body">
                <b>{r.label}</b>
                <span>{r.sub}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 09 — Built for Moments */}
      <section className="sx-split sx-split--dark sx-split--rev" style={{ background: "var(--text-ink)" }}>
        <div className="sx-split__media">
          <img src={wentworthGreenWall} alt="Golden hour, SCAPE" loading="lazy" />
        </div>
        <div className="sx-split__body">
          <h2 ref={momentsReveal} className="sx-h2 scape-reveal" style={{ fontSize: "clamp(36px, 4vw, 56px)", lineHeight: 1.05 }}>
            Built for
            <br />
            Moments.
          </h2>
          <div className="sx-rule" style={{ margin: 0 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {MOMENTS.map((m) => (
              <span key={m} style={{ ...serif, color: "rgba(248,247,244,0.8)", fontSize: 17, fontStyle: "italic" }}>
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 10 — Process */}
      <section id="process" className="sx-sec">
        <span className="sx-eyebrow">The process</span>
        <div className="sx-steps" style={{ marginTop: 32 }}>
          {PROCESS.map((step) => (
            <div className="sx-step" key={step.n}>
              <span className="sx-step__n">{step.n}</span>
              <div className="sx-step__bar" />
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        image={wagnerView1}
        title="Ready to Escape?"
        text="Let's create an outdoor space you'll never want to leave."
        primary={{ to: "/contact", label: "Start your project →" }}
      />

      <style>{`
        .scape-featured-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 960px) {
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
        }
      `}</style>
    </div>
  );
}
