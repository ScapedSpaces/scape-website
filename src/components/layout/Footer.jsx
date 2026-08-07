import { Link } from "react-router-dom";
import { SocialIcon } from "../SocialIcon";
import logo from "../../assets/logos/scape-logo-white-new.png";

const COLS = [
  {
    title: "Services",
    items: [
      { label: "LandScape", to: "/services" },
      { label: "HardScape", to: "/services" },
      { label: "AquaScape", to: "/services" },
      { label: "FireScape", to: "/services" },
      { label: "LightScape", to: "/services" },
    ],
  },
  {
    title: "Company",
    to: "/about",
    items: [
      { label: "Projects", to: "/projects" },
      { label: "Materials", to: "/materials" },
      { label: "Guarantee", to: "/guarantee" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Follow",
    items: [
      { label: "Facebook", href: "https://www.facebook.com/scapespaces" },
      { label: "Instagram", href: "https://www.instagram.com/scape_spaces/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/scapedspaces/" },
      { label: "Pinterest", href: "https://za.pinterest.com/scapedspace/" },
      { label: "WhatsApp", href: "https://wa.me/27741937539" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--charcoal)",
        color: "rgba(248,247,244,0.55)",
        padding: "72px 48px 32px",
        fontFamily: "var(--font-family-editorial-sans)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "48px", marginBottom: "56px" }}>
        <div>
          <img
            src={logo}
            alt="SCAPE"
            style={{ height: "84px", width: "auto", maxWidth: "none", marginLeft: "-32px", marginBottom: "20px" }}
          />
          <p style={{ maxWidth: "260px", fontSize: "13px", lineHeight: 1.7 }}>
            SCAPE creates outdoor architecture for modern living.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h5
              style={{
                color: "var(--warm-white)",
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "18px",
              }}
            >
              {c.to ? <Link to={c.to}>{c.title}</Link> : c.title}
            </h5>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13px" }}>
              {c.items.map((i) =>
                i.to ? (
                  <Link key={i.label} to={i.to}>
                    {i.label}
                  </Link>
                ) : i.href ? (
                  <a
                    key={i.label}
                    href={i.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                  >
                    <SocialIcon name={i.label} size={15} />
                    {i.label}
                  </a>
                ) : (
                  <span key={i.label}>{i.label}</span>
                )
              )}
            </div>
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(248,247,244,0.12)", paddingTop: "24px", fontSize: "11px" }}>
        © 2026 SCAPE. Proudly part of{" "}
        <a href="https://www.nobleconstellation.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
          Noble Constellation
        </a>
        . All rights reserved.
      </div>
    </footer>
  );
}
