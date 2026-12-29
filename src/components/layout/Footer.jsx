import { Link } from "react-router-dom";
import { SocialIcon } from "../SocialIcon";
import logo from "../../assets/logos/scape-logo-white-new.png";

const COLS = [
  {
    title: "Build",
    items: [
      { label: "Composite decking", to: "/decking" },
      { label: "Pergolas", to: "/pergolas" },
      { label: "Lighting", to: "/lighting" },
      { label: "The Eva-Last range", to: "/products" },
    ],
  },
  {
    title: "Services",
    to: "/services",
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
    <footer className="sx-footer">
      <div className="sx-footer__grid">
        <div className="sx-footer__brand">
          <img src={logo} alt="SCAPE" />
          <p>SCAPE creates outdoor architecture for modern living.</p>
          <p>
            <a href="tel:+27741937539">074 193 7539</a>
            <br />
            <a href="mailto:wesley@scaped.co.za">wesley@scaped.co.za</a>
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h5>{c.to ? <Link to={c.to}>{c.title}</Link> : c.title}</h5>
            <div className="sx-footer__links">
              {c.items.map((i) =>
                i.to ? (
                  <Link key={i.label} to={i.to}>
                    {i.label}
                  </Link>
                ) : (
                  <a key={i.label} href={i.href} target="_blank" rel="noopener noreferrer">
                    <SocialIcon name={i.label} size={15} />
                    {i.label}
                  </a>
                )
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="sx-footer__legal">
        © 2026 SCAPE. Proudly part of{" "}
        <a href="https://www.nobleconstellation.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
          Noble Constellation
        </a>
        . All rights reserved.
      </div>
    </footer>
  );
}
