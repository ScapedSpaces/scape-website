import { Link, useParams, Navigate } from "react-router-dom";
import { getServiceBySlug, materialPartners } from "../data/services";
import { projects } from "../data/projects";
import { useDocumentHead } from "../hooks/useDocumentHead";
import { useReveal } from "../hooks/useReveal";
import { useParallax } from "../hooks/useParallax";
import { useHeroScrollFade } from "../hooks/useHeroScrollFade";
import { useCardParallax } from "../hooks/useCardParallax";

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

function RelatedProjectCard({ p }) {
  const parallaxRef = useCardParallax(16);
  return (
    <Link
      to={`/projects/${p.slug}`}
      viewTransition
      className="scape-card"
      style={{ position: "relative", display: "block", height: 340, overflow: "hidden", color: "inherit" }}
    >
      <div className="scape-card-media" style={{ position: "absolute", inset: 0 }}>
        <img ref={parallaxRef} src={p.image} alt={p.name} />
      </div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(18,18,18,0) 55%, rgba(18,18,18,0.85) 100%)" }} />
      <div className="scape-card-info" style={{ position: "absolute", left: 20, right: 20, bottom: 20 }}>
        <h4 style={{ ...serif, color: "var(--warm-white)", fontSize: 18, fontWeight: 500, margin: 0 }}>{p.name}</h4>
        <p style={{ color: "var(--text-secondary-ed)", fontSize: 12, margin: "4px 0 0" }}>{p.location}</p>
      </div>
    </Link>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  const headingReveal = useReveal();
  const parallaxRef = useParallax();
  const heroFade = useHeroScrollFade();

  useDocumentHead(
    service
      ? {
          title: `${service.title} | SCAPE`,
          description: service.metaDescription,
        }
      : {}
  );

  if (!service) return <Navigate to="/services" replace />;

  const partner = service.materialPartner ? materialPartners[service.materialPartner] : null;
  const relatedProjects = service.relatedCategory
    ? projects.filter((p) => p.categories.includes(service.relatedCategory)).slice(0, 3)
    : [];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>

      <section style={{ position: "relative", height: "70vh", minHeight: 480, overflow: "hidden" }}>
        <div ref={parallaxRef} style={{ position: "absolute", top: "-12%", left: 0, right: 0, height: "124%", willChange: "transform" }}>
          <img src={service.hero} alt={service.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(18,18,18,0.2) 0%, rgba(18,18,18,0.15) 40%, rgba(18,18,18,0.75) 100%)",
          }}
        />
        <div ref={heroFade} style={{ position: "absolute", left: 48, right: 48, bottom: 56, maxWidth: 760 }}>
          <span style={{ color: "var(--scape-yellow)", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {service.keyword}
          </span>
          <h1
            ref={headingReveal}
            className="scape-reveal"
            style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 6vw, 68px)", fontWeight: 500, margin: "16px 0 0" }}
          >
            {service.title}
          </h1>
        </div>
      </section>

      <section style={{ padding: "96px var(--edge)", display: "flex", justifyContent: "center" }}>
        <p style={{ ...serif, fontSize: "clamp(20px, 2.2vw, 26px)", lineHeight: 1.6, fontWeight: 400, maxWidth: 720, textAlign: "center", margin: 0 }}>
          {service.intro}
        </p>
      </section>

      <section style={{ padding: "0 var(--gutter) 96px", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{ ...serif, fontSize: 24, fontWeight: 500, margin: "0 0 24px" }}>Why {service.label.toLowerCase()}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px 32px" }} className="scape-service-benefits">
          {service.benefits.map((b) => (
            <div key={b} style={{ display: "flex", gap: "12px", fontSize: 15, color: "var(--text-secondary-ed)", lineHeight: 1.6 }}>
              <span style={{ color: "var(--scape-yellow)" }}>—</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </section>

      {partner && (
        <section style={{ background: "var(--charcoal)", padding: "80px var(--edge)", textAlign: "center" }}>
          <span style={{ color: "var(--text-secondary-ed)", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Material Partner
          </span>
          <h3 style={{ ...serif, color: "var(--warm-white)", fontSize: 32, fontWeight: 500, margin: "16px 0" }}>{partner.name}</h3>
          <p style={{ color: "rgba(248,247,244,0.7)", fontSize: 15, maxWidth: 480, margin: "0 auto 24px", lineHeight: 1.7 }}>
            {partner.blurb}
          </p>
          <a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--scape-yellow)", borderBottom: "1px solid var(--scape-yellow)" }}
          >
            Visit {partner.name} →
          </a>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section style={{ padding: "96px var(--edge)", background: "var(--warm-white)" }}>
          <h2 style={{ ...serif, fontSize: 24, fontWeight: 500, textAlign: "center", margin: "0 0 40px" }}>Recent work</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", maxWidth: 1100, margin: "0 auto" }} className="scape-service-projects">
            {relatedProjects.map((p) => (
              <RelatedProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      )}

      <section style={{ padding: "96px var(--gutter)", maxWidth: 720, margin: "0 auto" }}>
        <h2 style={{ ...serif, fontSize: 24, fontWeight: 500, margin: "0 0 32px" }}>Frequently asked</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {service.faq.map((f) => (
            <div key={f.q}>
              <h4 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 8px" }}>{f.q}</h4>
              <p style={{ fontSize: 15, color: "var(--text-secondary-ed)", lineHeight: 1.7, margin: 0 }}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "0 var(--edge) 64px", textAlign: "center" }}>
        <Link to="/services" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-secondary-ed)" }}>
          ← All Services
        </Link>
      </section>

      <section style={{ background: "var(--charcoal)", padding: "120px var(--edge)", textAlign: "center" }}>
        <h2 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 500, margin: "0 0 32px" }}>
          Ready to build your {service.label.toLowerCase()}?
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

      <style>{`
        @media (max-width: 640px) {
          .scape-service-benefits {
            grid-template-columns: 1fr !important;
          }
          .scape-service-projects {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
