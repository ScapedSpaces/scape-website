import { useReveal } from "../hooks/useReveal";

// Full-bleed hero. The header floats over it, so the body keeps clear of the top.
export function PageHero({ image, alt = "", eyebrow, title, lead, children, tall = false, position = "center", credit }) {
  const reveal = useReveal();
  return (
    <section className={`sx-hero${tall ? " sx-hero--tall" : ""}`}>
      <div className="sx-hero__media">
        <img src={image} alt={alt} style={{ objectPosition: position }} fetchPriority="high" />
      </div>
      <div className="sx-hero__scrim" />
      <div className="sx-hero__body">
        {eyebrow && <span className="sx-eyebrow">{eyebrow}</span>}
        <h1 ref={reveal} className="sx-h1 scape-reveal">
          {title}
        </h1>
        {lead && <p className="sx-lead">{lead}</p>}
        {children}
      </div>
      {credit && <span className="sx-hero__credit">{credit}</span>}
    </section>
  );
}
