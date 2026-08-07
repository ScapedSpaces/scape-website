import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SocialIcon } from "../SocialIcon";
import logo from "../../assets/logos/scape-logo-white-new.png";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
];

const MENU_LINKS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Materials", to: "/materials" },
  { label: "Guarantee", to: "/guarantee" },
  { label: "Company", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/scapespaces" },
  { label: "Instagram", href: "https://www.instagram.com/scape_spaces/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/scapedspaces/" },
  { label: "Pinterest", href: "https://za.pinterest.com/scapedspace/" },
  { label: "WhatsApp", href: "https://wa.me/27741937539" },
];

function isLinkActive(pathname, to) {
  return to === "/" ? pathname === "/" : pathname.startsWith(to);
}

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "28px 48px",
          fontFamily: "var(--font-family-editorial-sans)",
        }}
      >
        <Link to="/" style={{ flexShrink: 0 }}>
          <img src={logo} alt="SCAPE — Outdoor Living Spaces" style={{ height: "90px", width: "auto", maxWidth: "none", marginLeft: "-34px" }} />
        </Link>
        <nav className="header-nav-links" style={{ display: "flex", gap: "36px" }}>
          {LINKS.map((l) => {
            const isActive = isLinkActive(pathname, l.to);
            return (
              <Link
                key={l.label}
                to={l.to}
                style={{
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: isActive ? "var(--scape-yellow)" : "rgba(248,247,244,0.85)",
                  paddingBottom: 4,
                  borderBottom: isActive ? "1px solid var(--scape-yellow)" : "1px solid transparent",
                }}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Link
            to="/contact"
            className="header-contact-btn"
            style={{
              border: "1px solid rgba(248,247,244,0.5)",
              color: "var(--warm-white)",
              padding: "10px 20px",
              fontSize: 12,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Contact
          </Link>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            style={{
              width: 40,
              height: 40,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "transparent",
              border: "1px solid rgba(248,247,244,0.5)",
              cursor: "pointer",
            }}
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M0 1h16M0 6h16M0 11h16" stroke="var(--warm-white)" strokeWidth="1" />
            </svg>
          </button>
        </div>
      </header>

      <style>{`
        @media (max-width: 768px) {
          .header-nav-links,
          .header-contact-btn {
            display: none !important;
          }
        }

        @media (max-width: 640px) {
          .mobile-menu-link {
            font-size: clamp(22px, 7vw, 32px) !important;
          }
          .mobile-menu-socials {
            flex-direction: column;
            row-gap: 14px;
          }
        }
      `}</style>

      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "var(--charcoal)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 48px" }}>
            <img
              src={logo}
              alt="SCAPE — Outdoor Living Spaces"
              style={{ height: "90px", width: "auto", maxWidth: "none", marginLeft: "-34px", flexShrink: 0 }}
            />
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              style={{
                width: 40,
                height: 40,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "transparent",
                border: "1px solid rgba(248,247,244,0.5)",
                cursor: "pointer",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M1 1l14 14M15 1L1 15" stroke="var(--warm-white)" strokeWidth="1" />
              </svg>
            </button>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 48px", gap: "20px" }}>
            {MENU_LINKS.map((l) => {
              const isActive = isLinkActive(pathname, l.to);
              return (
                <Link
                  key={l.label}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="mobile-menu-link"
                  style={{
                    fontFamily: "var(--font-family-editorial-serif)",
                    fontSize: "clamp(32px, 6vw, 56px)",
                    fontWeight: 500,
                    color: isActive ? "var(--scape-yellow)" : "var(--warm-white)",
                  }}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="mobile-menu-socials" style={{ display: "flex", flexWrap: "wrap", rowGap: "16px", columnGap: "24px", padding: "0 48px 48px" }}>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: 12,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "rgba(248,247,244,0.6)",
                }}
              >
                <SocialIcon name={s.label} size={15} />
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
