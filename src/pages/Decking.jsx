import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { ComparisonTable } from "../components/ComparisonTable";
import { Swatches } from "../components/Swatches";
import { Faq } from "../components/Faq";
import { CtaBand } from "../components/CtaBand";
import { useDocumentHead } from "../hooks/useDocumentHead";
import { useReveal } from "../hooks/useReveal";
import { getProjectBySlug } from "../data/projects";
import { deckingOptions, deckIncluded, deckDesign, quoteSteps, deckingFaq } from "../data/evalast";

import heroImg from "../assets/projects/lessing/pool-wide.jpg";
import ctaImg from "../assets/projects/brown/pool-wide.jpg";

const BUILT = ["knight-scape", "lessing-scape", "gray-scape"].map(getProjectBySlug);

function OptionRow({ o, index }) {
  const dark = index % 2 === 1;
  const reveal = useReveal();
  return (
    <section id={`option-${o.id}`} className={`sx-split${dark ? " sx-split--dark sx-split--rev" : ""}`}>
      <div className="sx-split__media">
        <img src={o.image} alt={`${o.name} decking`} loading="lazy" />
        <span className="sx-credit">{o.credit}</span>
      </div>
      <div className="sx-split__body">
        <div>
          <span className="sx-eyebrow">{o.family}</span>
          <h2 ref={reveal} className="sx-h2 scape-reveal">
            {o.name}
          </h2>
        </div>
        <p className="sx-lead">{o.summary}</p>
        <dl className="sx-specs">
          <dt>Construction</dt>
          <dd>{o.construction}</dd>
          <dt>Board</dt>
          <dd>
            {o.board} · {o.finish}
          </dd>
          <dt>Warranty</dt>
          <dd>{o.warranty}</dd>
          <dt>Upkeep</dt>
          <dd>{o.maintenance}</dd>
          <dt>Best for</dt>
          <dd>{o.bestFor}</dd>
        </dl>
        <Swatches colours={o.colours} />
        <div className="sx-actions" style={{ marginTop: 8 }}>
          <Link
            className="sx-btn"
            to={`/contact?service=HardScape&details=${encodeURIComponent(`Decking enquiry: ${o.name}.`)}`}
          >
            Design with {o.name}
          </Link>
          {o.link && (
            <a className="sx-link" href={o.link} target="_blank" rel="noopener noreferrer">
              Product details ↗
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Decking() {
  useDocumentHead({
    title: "Composite deck design | SCAPE",
    description:
      "Premium composite deck design and installation. Apex PLUS, Infinity and Eva-tech bamboo composite, plus Balau hardwood, designed around your home.",
  });
  const introReveal = useReveal();
  const compareReveal = useReveal();
  const extrasReveal = useReveal();
  const stepsReveal = useReveal();
  const faqReveal = useReveal();

  return (
    <div className="sx">
      <PageHero
        image={heroImg}
        alt="Composite deck and pool, Lessing Scape"
        eyebrow="Decking"
        title="Decks, designed."
        lead="A deck shapes how you move, sit and gather outside. We design it around your home, then build it in materials made to last."
      >
        <div className="sx-actions">
          <a className="sx-btn" href="#compare">
            Compare materials
          </a>
          <Link className="sx-btn sx-btn--ghost" to="/contact?service=HardScape&details=Decking%20enquiry.">
            Discuss your design
          </Link>
        </div>
      </PageHero>

      <section className="sx-sec sx-sec--dark">
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">Deck design</span>
            <h2 ref={introReveal} className="sx-h2 scape-reveal">
              The details make the deck.
            </h2>
          </div>
        </div>
        <div className="sx-steps">
          {deckDesign.map((d, i) => (
            <div className="sx-step" key={d.title}>
              <span className="sx-step__n">{String(i + 1).padStart(2, "0")}</span>
              <div className="sx-step__bar" />
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="compare" className="sx-sec" style={{ scrollMarginTop: 24 }}>
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">Compare</span>
            <h2 ref={compareReveal} className="sx-h2 scape-reveal">
              The materials, side by side.
            </h2>
          </div>
          <p className="sx-lead" style={{ maxWidth: "46ch" }}>
            The same crew and the same standards on every deck. What changes is the board: how it is made, how it is protected and how long the
            manufacturer stands behind it.
          </p>
        </div>
        <ComparisonTable />
        <p className="sx-note" style={{ marginTop: 20 }}>
          Colours on screen differ slightly from the real boards. Ask us for samples.
        </p>
      </section>

      {deckingOptions.map((o, i) => (
        <OptionRow key={o.id} o={o} index={i} />
      ))}

      <section className="sx-sec">
        <div>
          <div>
            <span className="sx-eyebrow">What's included</span>
            <h2 ref={extrasReveal} className="sx-h2 scape-reveal" style={{ marginBottom: 28 }}>
              In every deck.
            </h2>
            <ul className="sx-list">
              {deckIncluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sx-sec sx-sec--dark">
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">How we work</span>
            <h2 ref={stepsReveal} className="sx-h2 scape-reveal">
              From first conversation to finished deck.
            </h2>
          </div>
        </div>
        <div className="sx-steps">
          {quoteSteps.map((s) => (
            <div className="sx-step" key={s.n}>
              <span className="sx-step__n">{s.n}</span>
              <div className="sx-step__bar" />
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <p className="sx-note" style={{ marginTop: 40 }}>
          Every installation carries our 24-month workmanship guarantee, and the boards carry the manufacturer's
          warranty. <Link to="/guarantee" style={{ textDecoration: "underline" }}>Read the guarantee</Link>.
        </p>
      </section>

      <section className="sx-sec sx-sec--flush" style={{ paddingBottom: 0 }}>
        <div className="sx-head" style={{ paddingInline: "var(--edge)" }}>
          <div>
            <span className="sx-eyebrow">Our work</span>
            <h2 className="sx-h2">Decks we've built.</h2>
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

      <section className="sx-sec">
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">Good to know</span>
            <h2 ref={faqReveal} className="sx-h2 scape-reveal">
              Questions we get asked.
            </h2>
          </div>
        </div>
        <Faq items={deckingFaq} />
      </section>

      <CtaBand
        image={ctaImg}
        title="Ready to design your deck?"
        text="Send a few photos and rough dimensions, and we will book a design visit."
        primary={{ to: "/contact?service=HardScape&details=Decking%20enquiry.", label: "Discuss your design" }}
      />
    </div>
  );
}
