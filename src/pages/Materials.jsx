import { Link } from "react-router-dom";
import { materials } from "../data/materials";
import { materialPartners } from "../data/services";
import { useHeroScrollFade } from "../hooks/useHeroScrollFade";

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

export function Materials() {
  const heroFade = useHeroScrollFade();

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ background: "var(--charcoal)", padding: "180px var(--edge) 64px" }}>
        <div ref={heroFade}>
          <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em" }}>MATERIALS</span>
          <h1 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 500, margin: "16px 0 40px", maxWidth: 640 }}>
            The palette we build with.
          </h1>
        </div>
        <div className="scape-materials-toprow">
          {materials.map((m) => (
            <a key={m.slug} href={`#${m.slug}`} className="scape-materials-toprow-item">
              <div className="scape-materials-toprow-imgwrap">
                <img src={m.image} alt={m.name} />
              </div>
              <span style={{ fontSize: 13, color: "var(--warm-white)" }}>{m.name}</span>
            </a>
          ))}
        </div>
      </section>

      <style>{`
        .scape-materials-toprow {
          display: flex;
          gap: 16px;
        }
        .scape-materials-toprow-item {
          flex: 1;
        }
        .scape-materials-toprow-imgwrap {
          width: 100%;
          height: 200px;
          overflow: hidden;
          margin-bottom: 12px;
        }
        .scape-materials-toprow-imgwrap img {
          display: block;
          width: 108%;
          height: 108%;
          object-fit: cover;
          margin: -4%;
        }

        @media (max-width: 640px) {
          .scape-materials-toprow {
            overflow-x: auto;
            gap: 16px;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 8px;
          }
          .scape-materials-toprow-item {
            flex: 0 0 140px;
            scroll-snap-align: start;
          }
          .scape-materials-toprow-imgwrap {
            height: 140px;
          }
          .scape-partners-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <section style={{ padding: "96px var(--edge) 120px", display: "flex", flexDirection: "column", gap: "80px" }}>
        {materials.map((m, i) => (
          <div key={m.name} id={m.slug} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "center", scrollMarginTop: 100 }}>
            {i % 2 === 0 ? (
              <>
                <img src={m.image} alt={m.name} style={{ width: "100%", height: 420, objectFit: "cover" }} />
                <div>
                  <h2 style={{ ...serif, fontSize: 32, fontWeight: 500, margin: "0 0 16px" }}>{m.name}</h2>
                  <div style={{ width: 40, height: 1, background: "var(--scape-yellow)", marginBottom: 16 }} />
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-secondary-ed)", maxWidth: 380, margin: 0 }}>{m.desc}</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h2 style={{ ...serif, fontSize: 32, fontWeight: 500, margin: "0 0 16px" }}>{m.name}</h2>
                  <div style={{ width: 40, height: 1, background: "var(--scape-yellow)", marginBottom: 16 }} />
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-secondary-ed)", maxWidth: 380, margin: 0 }}>{m.desc}</p>
                </div>
                <img src={m.image} alt={m.name} style={{ width: "100%", height: 420, objectFit: "cover" }} />
              </>
            )}
          </div>
        ))}
      </section>

      <section style={{ padding: "96px var(--edge)", background: "var(--warm-white)" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Material Partners
          </span>
          <h2 style={{ ...serif, fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 500, margin: "16px 0 0" }}>
            Who we build with.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 48, maxWidth: 900, margin: "0 auto" }} className="scape-partners-grid">
          {Object.values(materialPartners).map((p) => (
            <div key={p.name} style={{ border: "1px solid var(--stone)", padding: "40px 32px", textAlign: "center" }}>
              <h3 style={{ ...serif, fontSize: 26, fontWeight: 500, margin: "0 0 16px" }}>{p.name}</h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary-ed)", lineHeight: 1.7, margin: "0 0 20px" }}>{p.blurb}</p>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-ink)", borderBottom: "1px solid var(--text-ink)" }}
              >
                Visit {p.name} →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--charcoal)", padding: "120px var(--edge)", textAlign: "center" }}>
        <h2 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 500, margin: "0 0 32px" }}>
          Ready to build with us?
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
