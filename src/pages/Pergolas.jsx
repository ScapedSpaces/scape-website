import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { Faq } from "../components/Faq";
import { CtaBand } from "../components/CtaBand";
import { useDocumentHead } from "../hooks/useDocumentHead";
import { useReveal } from "../hooks/useReveal";
import { getProjectBySlug } from "../data/projects";
import { lifespanBeams, lifespanColours, pergolaFaq } from "../data/evalast";

import heroImg from "../assets/projects/wentworth/patio.jpg";
import beachImg from "../assets/eva-last/pergola/lifespan-beach.jpg";
import walkwayImg from "../assets/eva-last/pergola/walkway.jpg";
import poolImg from "../assets/eva-last/pergola/pool.jpg";
import gardenImg from "../assets/eva-last/pergola/garden.jpg";
import litImg from "../assets/eva-last/pergola/lifespan-lit.jpg";
import ctaImg from "../assets/projects/simonova/pergola-deck.jpg";

const BUILT = ["lawrenson-scape", "wentworth-scape", "simonova-scape"].map(getProjectBySlug);

const CONSTRUCTION = [
  {
    title: "Posts",
    text: "Galvanised steel posts carry the structure. Each one is sleeved in a square composite cover in your chosen colour and finished with a cap.",
  },
  {
    title: "Beams",
    text: "Lifespan rafters and beams, cut and mitred to the design. The 100 × 30 mm profile is the all-rounder; the 150 × 50 mm adds presence.",
  },
  {
    title: "Joints",
    text: "Concealed clip-in connectors and mitred splices mean there are no visible brackets, so the lines stay clean.",
  },
];

export function Pergolas() {
  useDocumentHead({
    title: "Pergolas | Lifespan aluminium-core beams | SCAPE",
    description:
      "Custom pergolas built with Eva-Last Lifespan beams: the look of timber with an aluminium core for longer spans and no repainting. Designed and installed by SCAPE.",
  });
  const introReveal = useReveal();
  const sizesReveal = useReveal();
  const buildReveal = useReveal();
  const priceReveal = useReveal();
  const faqReveal = useReveal();

  return (
    <div className="sx">
      <PageHero
        image={heroImg}
        alt="Louvre pergola over a composite deck, Wentworth Scape"
        eyebrow="Pergolas"
        title="Shade with structure."
        lead="Lifespan pergolas pair the look of timber beams with an aluminium core, so they span further and never need repainting."
      >
        <div className="sx-actions">
          <Link className="sx-btn" to="/contact?service=HardScape&details=Pergola%20enquiry.">
            Discuss your pergola
          </Link>
          <a className="sx-link" href="#sizes" style={{ color: "var(--warm-white)" }}>
            See the beams →
          </a>
        </div>
      </PageHero>

      <section className="sx-split">
        <div className="sx-split__media">
          <img src={beachImg} alt="A Lifespan pergola over a deck with a view of the beach" loading="lazy" />
          <span className="sx-credit">Photo: Eva-Last</span>
        </div>
        <div className="sx-split__body">
          <div>
            <span className="sx-eyebrow">Lifespan beams</span>
            <h2 ref={introReveal} className="sx-h2 scape-reveal">
              Timber looks. Aluminium strength.
            </h2>
          </div>
          <p className="sx-lead">
            Every beam has an extruded aluminium core inside a bamboo composite shell. The core gives the span of a much heavier solid beam and
            makes it easier to install at height. The shell has the brushed timber look of Eva-tech and resists rot, corrosion, insects and UV.
          </p>
          <ul className="sx-facts">
            <li>Longer spans, no sagging</li>
            <li>No painting, oiling or sealing</li>
            <li>Concealed connectors</li>
            <li>Matches Eva-tech decking</li>
          </ul>
          <div className="sx-actions">
            <a className="sx-link" href="https://www.eva-last.co.za/products/pergola/" target="_blank" rel="noopener noreferrer">
              Product details ↗
            </a>
          </div>
        </div>
      </section>

      <section id="sizes" className="sx-sec sx-sec--paper" style={{ scrollMarginTop: 24 }}>
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">The beams</span>
            <h2 ref={sizesReveal} className="sx-h2 scape-reveal">
              Three sizes, three colours.
            </h2>
          </div>
          <p className="sx-lead" style={{ maxWidth: "46ch" }}>
            Lifespan comes in the Eva-tech colour range, so the pergola and the deck beneath it can share a single, matched finish.
          </p>
        </div>
        <div className="sx-cards">
          {lifespanBeams.map((b) => (
            <div className="sx-card" key={b.size}>
              <div className="sx-card__body">
                <span className="sx-eyebrow" style={{ margin: 0 }}>
                  {b.weight}
                </span>
                <span className="sx-card__price">{b.size}</span>
                <p>{b.use}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="sx-cards" style={{ marginTop: "clamp(16px, 2vw, 28px)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))" }}>
          {lifespanColours.map((c) => (
            <div className="sx-card" key={c.name}>
              <img src={c.image} alt={`Lifespan beam in ${c.name}`} loading="lazy" style={{ aspectRatio: "16 / 9", objectFit: "contain", background: "#fff", padding: 16 }} />
              <div className="sx-card__body" style={{ paddingTop: 16 }}>
                <b className="sx-h3" style={{ fontSize: 20 }}>
                  {c.name}
                </b>
              </div>
            </div>
          ))}
        </div>
        <p className="sx-note" style={{ marginTop: 20 }}>
          Colours on screen differ slightly from the real beams. Ask us for samples.
        </p>
      </section>

      <section className="sx-sec sx-sec--dark">
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">How we build one</span>
            <h2 ref={buildReveal} className="sx-h2 scape-reveal">
              Built to be looked at from every side.
            </h2>
          </div>
        </div>
        <div className="sx-steps">
          {CONSTRUCTION.map((c, i) => (
            <div className="sx-step" key={c.title}>
              <span className="sx-step__n">{String(i + 1).padStart(2, "0")}</span>
              <div className="sx-step__bar" />
              <h3>{c.title}</h3>
              <p style={{ maxWidth: "36ch" }}>{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sx-split sx-split--rev">
        <div className="sx-split__media">
          <img src={litImg} alt="A pergola lit warmly at dusk" loading="lazy" />
          <span className="sx-credit">Photo: Eva-Last</span>
        </div>
        <div className="sx-split__body">
          <div>
            <span className="sx-eyebrow">Designed to the site</span>
            <h2 ref={priceReveal} className="sx-h2 scape-reveal">
              Every pergola is designed for its place.
            </h2>
          </div>
          <p className="sx-lead">
            The footprint, span and posts are drawn around your home, along with any lighting, shade or screening. Each proposal follows a site visit.
          </p>
          <ul className="sx-list">
            <li>Building a deck beneath it? <Link to="/decking" className="sx-link">See our deck design</Link>.</li>
            <li>Want it to glow after dark? <Link to="/lighting" className="sx-link">See our lighting</Link>.</li>
          </ul>
          <div className="sx-actions">
            <Link className="sx-btn" to="/contact?service=HardScape&details=Pergola%20enquiry.">
              Request a pergola quote
            </Link>
          </div>
        </div>
      </section>

      <section className="sx-sec sx-sec--flush" style={{ paddingBottom: 0 }}>
        <div className="sx-head" style={{ paddingInline: "var(--edge)" }}>
          <div>
            <span className="sx-eyebrow">Our work</span>
            <h2 className="sx-h2">Pergolas we've built.</h2>
          </div>
          <Link to="/projects" className="sx-link">
            All projects →
          </Link>
        </div>
        <div className="sx-range" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}>
          {BUILT.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`}>
              <img src={p.image} alt={`${p.name}, ${p.location}`} loading="lazy" />
              <div className="sx-range__scrim" />
              <div className="sx-range__body">
                <b>{p.name}</b>
                <span>{p.location}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="sx-sec sx-sec--flush" style={{ paddingBottom: 0 }}>
        <div className="sx-head" style={{ paddingInline: "var(--edge)" }}>
          <div>
            <span className="sx-eyebrow">More ways to use Lifespan</span>
            <h2 className="sx-h2">Over a walkway, a pool or a garden.</h2>
          </div>
          <p className="sx-note">Photos: Eva-Last</p>
        </div>
        <div className="sx-range" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}>
          {[
            { src: walkwayImg, label: "Over a walkway" },
            { src: poolImg, label: "Over a pool deck" },
            { src: gardenImg, label: "In the garden" },
          ].map((t) => (
            <div key={t.label} style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden", background: "var(--charcoal)" }}>
              <img src={t.src} alt={t.label} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
              <div className="sx-range__scrim" />
              <div className="sx-range__body">
                <b style={{ fontSize: 20 }}>{t.label}</b>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sx-sec">
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">Good to know</span>
            <h2 ref={faqReveal} className="sx-h2 scape-reveal">
              Pergola questions.
            </h2>
          </div>
        </div>
        <Faq items={pergolaFaq} />
      </section>

      <CtaBand
        image={ctaImg}
        title="Let's put a roof on your evenings."
        text="Tell us about the space and we will design a pergola to suit it."
        primary={{ to: "/contact?service=HardScape&details=Pergola%20enquiry.", label: "Request a pergola quote" }}
      />
    </div>
  );
}
