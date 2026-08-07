import { Link, useParams, Navigate } from "react-router-dom";
import { getProjectBySlug } from "../data/projects";
import wentworthLighting from "../assets/projects/wentworth/lighting.jpg";

const FOCUS_OVERRIDES = new Map([[wentworthLighting, "50% 22%"]]);

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

export function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ position: "relative", height: "80vh", minHeight: 520, overflow: "hidden" }}>
        <img src={project.gallery[0]} alt={project.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(18,18,18,0.15) 0%, rgba(18,18,18,0.1) 40%, rgba(18,18,18,0.75) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 48, right: 48, bottom: 56 }}>
          <div style={{ display: "flex", gap: "16px", marginBottom: 20 }}>
            {project.categories.map((c) => (
              <span key={c} style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--scape-yellow)" }}>
                {c}
              </span>
            ))}
          </div>
          <h1 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 500, margin: "0 0 8px" }}>
            {project.name}
          </h1>
          <p style={{ color: "rgba(248,247,244,0.75)", fontSize: 14, margin: 0 }}>{project.location}</p>
        </div>
      </section>

      <section style={{ padding: "96px 48px", display: "flex", justifyContent: "center" }}>
        <p style={{ ...serif, fontSize: "clamp(20px, 2.2vw, 26px)", lineHeight: 1.6, fontWeight: 400, maxWidth: 720, textAlign: "center", margin: 0 }}>
          {project.description}
        </p>
      </section>

      <section style={{ padding: "0 48px 120px", display: "flex", flexDirection: "column", gap: "24px" }}>
        {project.gallery.slice(1).map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${project.name} — photo ${i + 2}`}
            className="scape-detail-photo"
            style={{
              width: "100%",
              height: i % 2 === 0 ? 640 : 480,
              objectFit: "cover",
              objectPosition: FOCUS_OVERRIDES.get(src) || "50% 50%",
            }}
          />
        ))}
      </section>

      <style>{`
        @media (max-width: 640px) {
          .scape-detail-photo {
            height: auto !important;
            object-fit: contain !important;
          }
        }
      `}</style>

      <section style={{ padding: "0 48px 64px" }}>
        <Link to="/projects" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-secondary-ed)" }}>
          ← Back to Projects
        </Link>
      </section>

      <section style={{ background: "var(--charcoal)", padding: "120px 48px", textAlign: "center" }}>
        <h2 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 500, margin: "0 0 32px" }}>
          Ready to build your escape?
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
