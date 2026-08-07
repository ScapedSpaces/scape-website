import { Link } from "react-router-dom";
import { materials } from "../data/materials";

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

export function Materials() {
  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ background: "var(--charcoal)", padding: "180px 48px 64px" }}>
        <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em" }}>MATERIALS</span>
        <h1 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 500, margin: "16px 0 40px", maxWidth: 640 }}>
          The palette we build with.
        </h1>
        <div style={{ display: "flex", gap: "16px" }}>
          {materials.map((m) => (
            <a key={m.slug} href={`#${m.slug}`} style={{ flex: 1 }}>
              <img src={m.image} alt={m.name} style={{ width: "100%", height: 200, objectFit: "cover", marginBottom: 12 }} />
              <span style={{ fontSize: 13, color: "var(--warm-white)" }}>{m.name}</span>
            </a>
          ))}
        </div>
      </section>

      <section style={{ padding: "96px 48px 120px", display: "flex", flexDirection: "column", gap: "80px" }}>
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

      <section style={{ background: "var(--charcoal)", padding: "120px 48px", textAlign: "center" }}>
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
