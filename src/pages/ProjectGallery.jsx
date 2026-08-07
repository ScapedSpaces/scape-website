import { useState } from "react";
import { Link } from "react-router-dom";
import { categories, projects } from "../data/projects";

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

export function ProjectGallery() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.categories.includes(active));

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ background: "var(--charcoal)", padding: "180px 48px 64px" }}>
        <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em" }}>PROJECTS</span>
        <h1 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 500, margin: "16px 0 40px", maxWidth: 640 }}>
          Every project, one philosophy.
        </h1>
        <div style={{ display: "flex", gap: "28px", flexWrap: "wrap" }}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                paddingBottom: 6,
                fontSize: 12,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: active === c ? "var(--warm-white)" : "var(--text-secondary-ed)",
                borderBottom: active === c ? "1px solid var(--scape-yellow)" : "1px solid transparent",
                cursor: "pointer",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="scape-gallery-grid" style={{ padding: "64px 48px 120px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
        {visible.map((p) => (
          <Link
            key={p.slug}
            to={`/projects/${p.slug}`}
            style={{ position: "relative", display: "block", height: 460, overflow: "hidden", color: "inherit" }}
          >
            <img src={p.image} alt={`${p.name} — ${p.location}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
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
              <p style={{ color: "rgba(248,247,244,0.75)", fontSize: 11, letterSpacing: "0.04em", margin: 0 }}>
                {p.categories.join(" · ")}
              </p>
            </div>
          </Link>
        ))}
      </section>

      <style>{`
        @media (max-width: 640px) {
          .scape-gallery-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
