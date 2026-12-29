import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SocialIcon } from "../SocialIcon";
import logo from "../../assets/logos/scape-logo-white-new.png";

const LINKS = [
  { label: "Projects", to: "/projects" },
  { label: "Decking", to: "/decking" },
  { label: "Pergolas", to: "/pergolas" },
  { label: "Lighting", to: "/lighting" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
];

const MENU_LINKS = [
  { label: "Home", to: "/" },
  ...LINKS,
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

  // The menu is a full-screen overlay: close it on Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sx-header">
        <Link to="/" className="sx-header__logo" aria-label="SCAPE — home">
          <img src={logo} alt="SCAPE — Outdoor Living Spaces" />
        </Link>
        <nav className="sx-nav" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.label} to={l.to} className={isLinkActive(pathname, l.to) ? "is-active" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="sx-header__tools">
          <Link to="/contact" className="sx-header__cta">
            Get a quote
          </Link>
          <button type="button" className="sx-iconbtn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path d="M0 1h16M0 6h16M0 11h16" stroke="var(--warm-white)" strokeWidth="1" />
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div className="sx-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sx-menu__top">
            <Link to="/" className="sx-header__logo" aria-label="SCAPE — home" onClick={() => setOpen(false)}>
              <img src={logo} alt="" />
            </Link>
            <button type="button" className="sx-iconbtn" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M1 1l14 14M15 1L1 15" stroke="var(--warm-white)" strokeWidth="1" />
              </svg>
            </button>
          </div>

          <nav className="sx-menu__links" aria-label="Site">
            {MENU_LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className={isLinkActive(pathname, l.to) ? "is-active" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="sx-menu__socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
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
