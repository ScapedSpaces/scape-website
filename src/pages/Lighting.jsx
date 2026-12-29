import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { Faq } from "../components/Faq";
import { CtaBand } from "../components/CtaBand";
import { useDocumentHead } from "../hooks/useDocumentHead";
import { useReveal } from "../hooks/useReveal";
import { lightingPrices, lightingPlaces, lightingFaq } from "../data/evalast";

import heroImg from "../assets/services/lightscape/1.jpg";
import nightPool from "../assets/services/lightscape/2.jpg";
import duskGarden from "../assets/services/lightscape/3.jpg";
import wenlockLed from "../assets/projects/wenlock/led-dusk.jpg";
import arcImg from "../assets/eva-last/lighting/pergola-arc.jpg";
import seatingImg from "../assets/eva-last/lighting/seating.jpg";

const CONTROL = [
  { title: "Remote control", text: "Switch the lights on and off from the deck." },
  { title: "Day and night schedule", text: "On at sunset, off at sunrise, on their own." },
  { title: "App control", text: "Switch and schedule from your phone, from anywhere." },
  { title: "Warm white LED", text: "Low energy and long life, with a soft, warm glow." },
];

export function Lighting() {
  useDocumentHead({
    title: "Outdoor lighting design | SCAPE",
    description:
      "Outdoor lighting design for decks, steps, seating and pergolas, with warm LED, smart scheduling and app control.",
  });
  const priceReveal = useReveal();
  const placeReveal = useReveal();
  const controlReveal = useReveal();
  const workReveal = useReveal();
  const faqReveal = useReveal();

  return (
    <div className="sx">
      <PageHero
        image={heroImg}
        alt="A lit pergola and outdoor dining area at night"
        eyebrow="Lighting"
        title="Finish it with light."
        lead="Lighting lets you use the deck and pergola after dark. Warm LED, tucked out of sight, gives a soft glow without any glare."
      >
        <div className="sx-actions">
          <Link className="sx-btn" to="/contact?service=LightScape&details=Lighting%20enquiry.">
            Discuss your lighting
          </Link>
          <a className="sx-link" href="#design" style={{ color: "var(--warm-white)" }}>
            See how we light →
          </a>
        </div>
      </PageHero>

      <section id="design" className="sx-sec sx-sec--dark" style={{ scrollMarginTop: 24 }}>
        <div className="sx-head">
          <div>
            <span className="sx-eyebrow">Lighting design</span>
            <h2 ref={priceReveal} className="sx-h2 scape-reveal">
              Light, designed in.
            </h2>
            <div className="sx-rule" />
            <p className="sx-lead">Planned with a new build, or added to the space you already have.</p>
          </div>
        </div>
        <div className="sx-steps">
          {[
            ...lightingPrices,
            { id: "feature", name: "Pendants and garden light", desc: "Larger schemes with pendants, festoons and planting light, designed around how you use the space." },
          ].map((p, i) => (
            <div className="sx-step" key={p.id}>
              <span className="sx-step__n">{String(i + 1).padStart(2, "0")}</span>
              <div className="sx-step__bar" />
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sx-split">
        <div className="sx-split__media">
          <img src={wenlockLed} alt="Warm LED tracing the pool edge at dusk, Wenlock Scape" loading="lazy" style={{ objectPosition: "30% center" }} />
        </div>
        <div className="sx-split__body">
          <div>
            <span className="sx-eyebrow">Where it goes</span>
            <h2 ref={placeReveal} className="sx-h2 scape-reveal">
              Light where you need it, and nowhere else.
            </h2>
          </div>
          <p className="sx-lead">
            Warm LED strips tucked under the deck edge or along the pergola beams give a soft glow with no glare. Pendant or festoon lights
            hung from a pergola turn it into a relaxed outdoor room for the evening.
          </p>
          <ul className="sx-list">
            {lightingPlaces.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sx-split sx-split--dark sx-split--rev">
        <div className="sx-split__media">
          <img src={arcImg} alt="A curved pergola lit from within at dusk" loading="lazy" />
          <span className="sx-credit">Photo: Eva-Last</span>
        </div>
        <div className="sx-split__body">
          <div>
            <span className="sx-eyebrow">Smart control</span>
            <h2 ref={controlReveal} className="sx-h2 scape-reveal">
              It switches itself on.
            </h2>
          </div>
          <p className="sx-lead">
            With smart automation, the lights come on at sunset and go off at sunrise without you lifting a finger, and you can still take over
            from your phone or a remote.
          </p>
          <dl className="sx-specs" style={{ gridTemplateColumns: "1fr" }}>
            {CONTROL.map((c) => (
              <div key={c.title} style={{ display: "grid", gridTemplateColumns: "minmax(150px, max-content) 1fr", gap: "4px 28px" }}>
                <dt style={{ color: "var(--warm-white)", fontWeight: 500 }}>{c.title}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>
          <div className="sx-actions">
            <Link className="sx-link" to="/services/smart-automation">
              Smart automation for the whole garden →
            </Link>
          </div>
        </div>
      </section>

      <section className="sx-sec sx-sec--flush" style={{ paddingBottom: 0 }}>
        <div className="sx-head" style={{ paddingInline: "var(--edge)" }}>
          <div>
            <span className="sx-eyebrow">After dark</span>
            <h2 ref={workReveal} className="sx-h2 scape-reveal">
              Lighting we've installed.
            </h2>
          </div>
          <Link to="/projects" className="sx-link">
            All projects →
          </Link>
        </div>
        <div className="sx-range" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}>
          {[
            { src: heroImg, label: "Pergola dining" },
            { src: nightPool, label: "Plunge pool deck" },
            { src: duskGarden, label: "Garden at dusk" },
          ].map((t) => (
            <div key={t.label} style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden", background: "var(--charcoal)" }}>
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
              Lighting questions.
            </h2>
          </div>
        </div>
        <Faq items={lightingFaq} />
      </section>

      <CtaBand
        image={seatingImg}
        title="See your space after sunset."
        text="Tell us about your deck, pergola or garden and we will plan the lighting around it."
        primary={{ to: "/contact?service=LightScape&details=Lighting%20enquiry.", label: "Request lighting quote" }}
      />
    </div>
  );
}
