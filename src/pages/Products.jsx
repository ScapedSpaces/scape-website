import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { CtaBand } from "../components/CtaBand";
import { useDocumentHead } from "../hooks/useDocumentHead";
import { useReveal } from "../hooks/useReveal";
import { evaLastRange } from "../data/evalast";

import heroImg from "../assets/eva-last/decking/curved-sunset.jpg";
import ctaImg from "../assets/eva-last/products/vistaclad.jpg";

const GROUP_IDS = {
  Decking: "decking",
  "Pergolas, screens & railing": "pergolas",
  "Wall cladding": "cladding",
  Interiors: "interiors",
};

const WHY = [
  { title: "Bamboo and recycled materials", text: "Every Eva-Last outdoor range pairs recycled raw ingredients with bamboo, which regrows far faster than hardwood." },
  { title: "Solar-powered manufacturing", text: "The boards are made using solar power, and no trees are felled for them." },
  { title: "Low upkeep", text: "No sanding, sealing or toxic treatments. Basic cleaning keeps them looking right." },
  { title: "Real warranties", text: "From 10 years on Eva-tech to 30 years on Apex PLUS, on top of our own 24-month workmanship guarantee." },
];

function ProductRow({ p, index }) {
  const dark = index % 2 === 1;
  const reveal = useReveal();
  return (
    <section className={`sx-split${dark ? " sx-split--dark sx-split--rev" : ""}`}>
      <div className="sx-split__media">
        <img src={p.image} alt={p.name} loading="lazy" />
        <span className="sx-credit">Photo: Eva-Last</span>
      </div>
      <div className="sx-split__body">
        <div>
          <span className="sx-eyebrow">{p.tag}</span>
          <h2 ref={reveal} className="sx-h2 scape-reveal">
            {p.name}
          </h2>
        </div>
        <p className="sx-lead">{p.desc}</p>
        <ul className="sx-facts">
          {p.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="sx-actions">
          {p.to ? (
            <Link className="sx-btn" to={p.to}>
              {p.to === "/decking" ? "See deck design" : "See pergolas"}
            </Link>
          ) : (
            <Link className="sx-btn" to={`/contact?details=${encodeURIComponent(`Product enquiry: ${p.name}.`)}`}>
              Ask about {p.name}
            </Link>
          )}
          <a className="sx-link" href={p.link} target="_blank" rel="noopener noreferrer">
            Product details ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export function Products() {
  useDocumentHead({
    title: "The Eva-Last range | Decking, pergolas, cladding and flooring | SCAPE",
    description:
      "Everything we build with from Eva-Last: Apex PLUS, Infinity and Eva-tech decking, Lifespan pergola beams, RapidRail, VistaClad and Revive cladding, TIER flooring and acoustic panels.",
  });
  const whyReveal = useReveal();

  let rowIndex = 0;

  return (
    <div className="sx">
      <PageHero
        image={heroImg}
        alt="A curved composite deck at sunset"
        eyebrow="Products"
        title="The Eva-Last range."
        lead="Decking, pergolas, railing, cladding and flooring: the bamboo composite products we know well, and build with."
        credit="Photo: Eva-Last"
      >
        <div className="sx-actions">
          <Link className="sx-btn" to="/decking">
            See deck design
          </Link>
          <Link className="sx-btn sx-btn--ghost" to="/contact">
            Ask about a product
          </Link>
        </div>
      </PageHero>

      <section className="sx-sec sx-sec--dark">
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">Why Eva-Last</span>
            <h2 ref={whyReveal} className="sx-h2 scape-reveal">
              Materials chosen to last.
            </h2>
          </div>
          <p className="sx-lead" style={{ maxWidth: "46ch" }}>
            Each product is specified as part of a design, then confirmed with you as real samples.
          </p>
        </div>
        <div className="sx-steps">
          {WHY.map((w, i) => (
            <div className="sx-step" key={w.title}>
              <span className="sx-step__n">{String(i + 1).padStart(2, "0")}</span>
              <div className="sx-step__bar" />
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      <nav className="sx-index" aria-label="Product groups">
        {evaLastRange.map((g) => (
          <a key={g.group} href={`#${GROUP_IDS[g.group]}`}>
            {g.group}
          </a>
        ))}
      </nav>

      {evaLastRange.map((g) => (
        <div key={g.group} id={GROUP_IDS[g.group]} className="sx-groupnote">
          <div className="sx-sec sx-sec--paper sx-sec--tight">
            <span className="sx-eyebrow" style={{ margin: 0 }}>
              {g.group}
            </span>
          </div>
          {g.items.map((p) => (
            <ProductRow key={p.id} p={p} index={rowIndex++} />
          ))}
        </div>
      ))}

      <CtaBand
        image={ctaImg}
        title="Not sure which one is right?"
        text="Tell us what you are building and we will recommend the right Eva-Last product for it."
        primary={{ to: "/contact", label: "Request a quote" }}
      />
    </div>
  );
}
