import { Icon } from "../components/Icon";
import { SocialIcon } from "../components/SocialIcon";
import logo from "../assets/logos/scape-logo-white-new.png";

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

const LINKS = [
  {
    label: "Save Contact",
    sub: "Add Wesley to your phone",
    href: "/wesley-noble-scape.vcf",
    download: "Wesley Noble - SCAPE.vcf",
    icon: "user-plus",
    primary: true,
  },
  {
    label: "Call",
    sub: "074 193 7539",
    href: "tel:+27741937539",
    icon: "phone",
  },
  {
    label: "WhatsApp",
    sub: "074 193 7539",
    href: "https://wa.me/27741937539",
    icon: "whatsapp",
  },
  {
    label: "Website",
    sub: "www.scaped.co.za",
    href: "https://www.scaped.co.za",
    icon: "globe",
  },
  {
    label: "Email",
    sub: "wesley@scaped.co.za",
    href: "mailto:wesley@scaped.co.za",
    icon: "mail",
  },
  {
    label: "Instagram",
    sub: "@scape_spaces",
    href: "https://www.instagram.com/scape_spaces/",
    icon: "instagram",
  },
];

export function WesleyCard() {
  return (
    <div
      style={{
        ...sans,
        minHeight: "100vh",
        background: "var(--charcoal)",
        color: "var(--warm-white)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "56px 24px 40px",
      }}
    >
      <img src={logo} alt="SCAPE" style={{ height: 56, width: "auto", marginBottom: 40 }} />

      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h1 style={{ ...serif, fontSize: "clamp(30px, 8vw, 40px)", fontWeight: 500, margin: "0 0 8px" }}>Wesley Noble</h1>
        <p style={{ fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--scape-yellow)", margin: 0 }}>
          Founder, SCAPE
        </p>
      </div>

      <div style={{ width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", gap: 12 }}>
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            download={l.download}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "16px 20px",
              background: l.primary ? "var(--scape-yellow)" : "rgba(248,247,244,0.06)",
              border: l.primary ? "none" : "1px solid rgba(248,247,244,0.14)",
              color: l.primary ? "var(--text-ink)" : "var(--warm-white)",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {l.icon === "instagram" || l.icon === "whatsapp" ? (
                <SocialIcon name={l.icon} size={20} color={l.primary ? "var(--text-ink)" : "var(--warm-white)"} />
              ) : (
                <Icon name={l.icon} size={20} color={l.primary ? "var(--text-ink)" : "var(--warm-white)"} strokeWidth={1.4} />
              )}
            </span>
            <span style={{ flex: 1 }}>
              <span style={{ display: "block", fontSize: 15, fontWeight: 600 }}>{l.label}</span>
              <span
                style={{
                  display: "block",
                  fontSize: 13,
                  color: l.primary ? "rgba(18,18,18,0.7)" : "rgba(248,247,244,0.55)",
                  marginTop: 2,
                }}
              >
                {l.sub}
              </span>
            </span>
          </a>
        ))}
      </div>

      <p style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,247,244,0.35)", marginTop: 48 }}>
        SCAPE — Outdoor Living Spaces
      </p>
    </div>
  );
}
