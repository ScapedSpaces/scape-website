import { Link, useParams, Navigate } from "react-router-dom";
import { getProjectBySlug } from "../data/projects";
import { useParallax } from "../hooks/useParallax";
import { useHeroScrollFade } from "../hooks/useHeroScrollFade";
import { useReveal } from "../hooks/useReveal";
import { LoopVideo } from "../components/LoopVideo";
import wentworthLighting from "../assets/projects/wentworth/lighting.jpg";

const FOCUS_OVERRIDES = new Map([[wentworthLighting, "50% 22%"]]);

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

export function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const parallaxRef = useParallax();
  const heroFade = useHeroScrollFade();
  const heroReveal = useReveal();

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ position: "relative", height: "80vh", minHeight: 520, overflow: "hidden" }}>
        <div ref={parallaxRef} style={{ position: "absolute", top: "-12%", left: 0, right: 0, height: "124%", willChange: "transform" }}>
          <img src={project.gallery[0]} alt={project.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(18,18,18,0.15) 0%, rgba(18,18,18,0.1) 40%, rgba(18,18,18,0.75) 100%)",
          }}
        />
        <div ref={heroFade} style={{ position: "absolute", left: 48, right: 48, bottom: 56 }}>
          <div ref={heroReveal} className="scape-reveal">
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
        </div>
      </section>

      <section style={{ padding: "96px var(--edge)", display: "flex", justifyContent: "center" }}>
        <p style={{ ...serif, fontSize: "clamp(20px, 2.2vw, 26px)", lineHeight: 1.6, fontWeight: 400, maxWidth: 720, textAlign: "center", margin: 0 }}>
          {project.description}
        </p>
      </section>

      {project.beforeAfter && (
        <section className="scape-compare">
          {[
            ["Before", project.beforeAfter.before],
            ["After", project.beforeAfter.after],
          ].map(([label, src]) => (
            <figure key={label}>
              <img src={src} alt={`${project.name}, ${label.toLowerCase()}`} loading="lazy" />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </section>
      )}

      {project.videos && (
        <section className="scape-videos">
          {project.videos.map((v) => (
            <LoopVideo key={v.src} {...v} />
          ))}
        </section>
      )}

      <section className="scape-gallery">
        {project.gallery.slice(1).map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${project.name} — photo ${i + 2}`}
            className="scape-detail-photo"
            style={{ objectPosition: FOCUS_OVERRIDES.get(src) || "50% 50%" }}
            onLoad={(e) => {
              const img = e.currentTarget;
              img.classList.toggle("is-portrait", img.naturalHeight > img.naturalWidth);
            }}
          />
        ))}
      </section>
      <section style={{ padding: "0 var(--edge) 64px" }}>
        <Link to="/projects" style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-secondary-ed)" }}>
          ← Back to Projects
        </Link>
      </section>

      <section style={{ background: "var(--charcoal)", padding: "120px var(--edge)", textAlign: "center" }}>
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
