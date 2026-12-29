import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";

const WHATSAPP = "https://wa.me/27741937539";

export function CtaBand({ title, text, image, primary = { to: "/contact", label: "Request a quote" }, whatsapp = true }) {
  const reveal = useReveal();
  return (
    <section className="sx-cta">
      {image && (
        <div className="sx-cta__bg">
          <img src={image} alt="" loading="lazy" />
        </div>
      )}
      <div className="sx-cta__inner">
        <h2 ref={reveal} className="sx-h1 scape-reveal" style={{ fontSize: "clamp(32px, 4.6vw, 64px)" }}>
          {title}
        </h2>
        <p className="sx-lead">{text}</p>
        <div className="sx-actions">
          <Link className="sx-btn" to={primary.to}>
            {primary.label}
          </Link>
          {whatsapp && (
            <a className="sx-btn sx-btn--ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
