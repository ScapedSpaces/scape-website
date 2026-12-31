import { Link } from "react-router-dom";
import { EditorialIcon } from "../components/EditorialIcon";
import { ServiceCarousel } from "../components/ServiceCarousel";
import { services as PRODUCT_TOPICS } from "../data/services";
import { useHeroScrollFade } from "../hooks/useHeroScrollFade";
import { useReveal } from "../hooks/useReveal";
import { useCardParallax } from "../hooks/useCardParallax";

import landscape1 from "../assets/services/landscape/1.jpg";
import landscape2 from "../assets/services/landscape/2.jpg";

import hardscape1 from "../assets/services/hardscape/1.jpg";
import hardscape2 from "../assets/services/hardscape/2.jpg";
import hardscape3 from "../assets/services/hardscape/3.jpg";
import hardscape4 from "../assets/services/hardscape/4.jpg";
import hardscape5 from "../assets/services/hardscape/5.jpg";
import hardscape6 from "../assets/services/hardscape/6.jpg";
import hardscape7 from "../assets/services/hardscape/7.jpg";
import hardscape8 from "../assets/services/hardscape/8.jpg";
import hardscape9 from "../assets/services/hardscape/9.jpg";

import aquascape1 from "../assets/services/aquascape/1.jpg";

import firescape1 from "../assets/services/firescape/1.jpg";
import firescape2 from "../assets/services/firescape/2.jpg";

import lightscape1 from "../assets/services/lightscape/1.jpg";
import lightscape2 from "../assets/services/lightscape/2.jpg";
import lightscape3 from "../assets/services/lightscape/3.jpg";
import lightscape4 from "../assets/services/lightscape/4.jpg";
import lightscape5 from "../assets/services/lightscape/5.jpg";
import lightscape6 from "../assets/services/lightscape/6.jpg";

import squiresFirePit from "../assets/projects/squires/fire-pit.jpg";
import squiresLounge from "../assets/projects/squires/lounge.jpg";
import squiresBorders from "../assets/projects/squires/borders.jpg";
import squiresKitchen from "../assets/projects/squires/kitchen.jpg";
import mollerNight from "../assets/projects/moller/night.jpg";
import mollerNightPool from "../assets/projects/moller/night-pool.jpg";
import wenlockLedEdge from "../assets/projects/wenlock/led-edge.jpg";

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

function TopicCard({ t }) {
  const parallaxRef = useCardParallax(16);
  return (
    <Link
      to={`/services/${t.slug}`}
      viewTransition
      className="scape-card"
      style={{ position: "relative", display: "block", height: 260, overflow: "hidden", color: "inherit" }}
    >
      <div className="scape-card-media" style={{ position: "absolute", inset: 0 }}>
        <img ref={parallaxRef} src={t.hero} alt={t.label} />
      </div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(18,18,18,0) 50%, rgba(18,18,18,0.8) 100%)" }} />
      <div className="scape-card-info" style={{ position: "absolute", left: 20, right: 20, bottom: 18 }}>
        <h4 style={{ ...serif, color: "var(--warm-white)", fontSize: 18, fontWeight: 500, margin: 0 }}>{t.label}</h4>
      </div>
    </Link>
  );
}

const SERVICES = [
  {
    slug: "landscape",
    icon: "landscape",
    name: "LandScape",
    tagline: "Where nature finds its place.",
    hook: "Bring nature into balance.",
    desc: "Soft landscaping transforms a space with carefully selected planting, lawns, trees and gardens that thrive in your environment. We design landscapes that add colour, texture and seasonal interest while creating outdoor spaces that feel alive and inviting.",
    images: [landscape1, landscape2],
  },
  {
    slug: "hardscape",
    icon: "hardscape",
    name: "HardScape",
    tagline: "Built for life outdoors.",
    hook: "The foundation of every great outdoor space.",
    desc: "From timber and composite decking to paving, natural stone, retaining walls and architectural concrete, we build durable outdoor structures that define how your space looks, feels and functions. Beautifully crafted and built to last.",
    images: [hardscape1, hardscape2, hardscape3, hardscape4, hardscape5, hardscape6, hardscape7, hardscape8, hardscape9],
  },
  {
    slug: "aquascape",
    icon: "aquascape",
    name: "AquaScape",
    tagline: "Where tranquillity flows.",
    hook: "Movement. Reflection. Calm.",
    desc: "Water introduces a sense of tranquillity that transforms any landscape. From elegant water features and ponds to pools and architectural fountains, we create aquatic spaces that add beauty, sound and serenity.",
    images: [aquascape1],
  },
  {
    slug: "firescape",
    icon: "firescape",
    name: "FireScape",
    tagline: "Where stories are shared.",
    hook: "Gather around the warmth.",
    desc: "A fire feature creates a natural place for people to connect. Whether it's a built-in braai, modern fire pit or outdoor fireplace, we design and build spaces that extend your evenings and bring people together throughout the year.",
    images: [squiresFirePit, squiresLounge, squiresBorders, squiresKitchen, firescape1, firescape2],
    project: { to: "/projects/squires-scape", name: "Squires Scape" },
  },
  {
    slug: "lightscape",
    icon: "lightscape",
    name: "LightScape",
    tagline: "Where evenings come alive.",
    hook: "Designed to shine after sunset.",
    desc: "The best outdoor spaces don't disappear when the sun goes down. Our lighting designs enhance architecture, improve safety and create atmosphere, highlighting key features while extending the enjoyment of your outdoor living spaces long into the evening.",
    images: [mollerNight, wenlockLedEdge, mollerNightPool, lightscape1, lightscape2, lightscape3, lightscape4, lightscape5, lightscape6],
    project: { to: "/projects/moller-scape", name: "Möller Scape" },
  },
];

export function Services() {
  const heroFade = useHeroScrollFade();
  const iconsReveal = useReveal();

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ background: "var(--charcoal)", padding: "180px var(--edge) 64px" }}>
        <div ref={heroFade}>
          <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em" }}>SERVICES</span>
          <h1 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 500, margin: "16px 0 56px", maxWidth: 640 }}>
            Five disciplines,
            <br />
            one outdoor space.
          </h1>
        </div>

        <div ref={iconsReveal} className="scape-services-icons scape-reveal" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
          {SERVICES.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", maxWidth: 140, textAlign: "center" }}>
              <EditorialIcon name={s.icon} color="var(--scape-yellow)" />
              <span style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--warm-white)" }}>
                {s.name}
              </span>
              <span style={{ ...serif, fontStyle: "italic", fontSize: 13, color: "rgba(248,247,244,0.6)" }}>{s.tagline}</span>
            </a>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          .scape-services-icons {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr);
            row-gap: 32px;
            column-gap: 16px;
          }
          .scape-services-icons > a {
            max-width: none !important;
          }
          .scape-services-icons svg {
            width: 26px;
            height: 26px;
          }
          .scape-services-icons span {
            font-size: 11px !important;
          }
        }
      `}</style>

      {SERVICES.map((s) => (
        <section key={s.slug} id={s.slug} style={{ scrollMarginTop: 100 }}>
          <ServiceCarousel images={s.images} alt={s.name} />
          <div style={{ padding: "56px var(--gutter) 96px", display: "flex", alignItems: "flex-start", gap: "32px", maxWidth: 900, margin: "0 auto" }}>
            <EditorialIcon name={s.icon} color="var(--scape-yellow)" />
            <div>
              <span style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-secondary-ed)" }}>{s.name}</span>
              <h2 style={{ ...serif, fontSize: 30, fontWeight: 500, margin: "12px 0 16px" }}>{s.hook}</h2>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-secondary-ed)", maxWidth: 560, margin: 0 }}>{s.desc}</p>
              {s.project && (
                <Link className="sx-link" to={s.project.to} viewTransition style={{ display: "inline-block", marginTop: 20 }}>
                  See {s.project.name} →
                </Link>
              )}
            </div>
          </div>
        </section>
      ))}

      <section style={{ background: "var(--warm-white)", padding: "96px var(--edge)" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Explore by Product
          </span>
          <h2 style={{ ...serif, fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 500, margin: "16px 0 0" }}>
            Go deeper on a specific product.
          </h2>
        </div>
        <div className="scape-topics-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
          {PRODUCT_TOPICS.map((t) => (
            <TopicCard key={t.slug} t={t} />
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          .scape-topics-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <section style={{ background: "var(--charcoal)", padding: "120px var(--edge)", textAlign: "center" }}>
        <h2 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 500, margin: "0 0 32px" }}>
          Not sure where to start?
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
          Book a Consultation →
        </Link>
      </section>
    </div>
  );
}
