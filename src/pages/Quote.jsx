import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Icon } from "../components/Icon";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mwlepwal";
const SERVICES = ["LandScape", "HardScape", "AquaScape", "FireScape", "LightScape"];

const serif = { fontFamily: "var(--font-family-editorial-serif)" };
const sans = { fontFamily: "var(--font-family-editorial-sans)" };

const labelStyle = {
  display: "block",
  fontSize: "12px",
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "var(--text-secondary-ed)",
  marginBottom: "10px",
};

const fieldStyle = {
  width: "100%",
  fontFamily: "var(--font-family-editorial-sans)",
  fontSize: "15px",
  padding: "14px 16px",
  border: "1px solid var(--stone)",
  background: "var(--warm-white)",
  boxSizing: "border-box",
};

const primaryBtn = {
  background: "var(--scape-yellow)",
  color: "var(--text-ink)",
  border: "none",
  padding: "16px 28px",
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  cursor: "pointer",
};

const secondaryBtn = {
  background: "transparent",
  color: "var(--text-ink)",
  border: "1px solid var(--stone)",
  padding: "16px 28px",
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  cursor: "pointer",
};

export function Quote() {
  // Pages like /decking link here with ?service=HardScape&details=… so the enquiry arrives pre-filled.
  const [params] = useSearchParams();
  const prefillService = params.get("service");
  const [step, setStep] = useState(1);
  const [service, setService] = useState(SERVICES.includes(prefillService) ? prefillService : null);
  const [details, setDetails] = useState(params.get("details") || "");
  const [contact, setContact] = useState({ name: "", surname: "", email: "", phone: "", suburb: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          details,
          name: contact.name,
          surname: contact.surname,
          email: contact.email,
          phone: contact.phone,
          suburb: contact.suburb,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSent(true);
    } catch {
      setError("Something went wrong sending your request — please try again, or reach out directly using the details on the left.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ ...sans, background: "var(--warm-white)", color: "var(--text-ink)" }}>
      <section style={{ background: "var(--charcoal)", padding: "180px var(--edge) 80px" }}>
        <span style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em" }}>CONTACT</span>
        <h1 style={{ ...serif, color: "var(--warm-white)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 500, margin: "16px 0 24px", maxWidth: 640 }}>
          Let's build your escape.
        </h1>
        <p style={{ color: "rgba(248,247,244,0.75)", fontSize: 16, maxWidth: 480, margin: 0 }}>
          Tell us about your space, or reach out directly — we'll get back to you within a day.
        </p>
      </section>

      <section style={{ padding: "80px var(--edge)", display: "flex", justifyContent: "flex-start", gap: "80px", flexWrap: "wrap" }}>
        <div style={{ maxWidth: "280px", width: "100%" }}>
          <p style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 24px" }}>
            Talk to us directly
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Icon name="user" size={18} />
              <span style={{ fontSize: 15 }}>Wesley Noble</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Icon name="mail" size={18} />
              <a href="mailto:wesley@scaped.co.za" style={{ fontSize: 15 }}>
                wesley@scaped.co.za
              </a>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Icon name="phone" size={18} />
              <a href="tel:+27741937539" style={{ fontSize: 15 }}>
                074 193 7539
              </a>
            </div>
            <a
              href="https://wa.me/27741937539"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "8px",
                border: "1px solid var(--stone)",
                padding: "12px 20px",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                width: "fit-content",
              }}
            >
              WhatsApp Us →
            </a>
          </div>
        </div>

        <div style={{ maxWidth: "560px", width: "100%" }}>
          {sent ? (
            <div>
              <h1 style={{ ...serif, fontSize: 36, fontWeight: 500, margin: "0 0 16px" }}>Request sent.</h1>
              <p style={{ fontSize: 16, color: "var(--text-secondary-ed)", lineHeight: 1.7 }}>
                Thanks, {contact.name || "there"} — we'll be in touch shortly to talk through your {service?.toLowerCase() || "project"}.
              </p>
            </div>
          ) : (
            <>
              <p style={{ fontSize: 12, color: "var(--text-secondary-ed)", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 16px" }}>
                Step {step} of 2
              </p>
              <h1 style={{ ...serif, fontSize: 32, fontWeight: 500, margin: "0 0 40px" }}>Request a quote.</h1>

              {step === 1 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <div>
                    <label style={labelStyle}>Which service?</label>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      {SERVICES.map((s) => (
                        <button
                          key={s}
                          onClick={() => setService(s)}
                          style={{
                            fontSize: 13,
                            padding: "10px 16px",
                            border: service === s ? "1px solid var(--scape-yellow)" : "1px solid var(--stone)",
                            background: service === s ? "var(--scape-yellow)" : "transparent",
                            color: "var(--text-ink)",
                            cursor: "pointer",
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Tell us about your space</label>
                    <textarea
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="A rough deck size, current condition, what you have in mind..."
                      style={{ ...fieldStyle, resize: "vertical" }}
                    />
                  </div>
                  <button onClick={() => setStep(2)} style={{ ...primaryBtn, alignSelf: "flex-start" }}>
                    Continue
                  </button>
                </div>
              )}

              {step === 2 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                    <div>
                      <label style={labelStyle}>Name</label>
                      <input style={fieldStyle} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
                    </div>
                    <div>
                      <label style={labelStyle}>Surname</label>
                      <input style={fieldStyle} value={contact.surname} onChange={(e) => setContact({ ...contact, surname: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                    <div>
                      <label style={labelStyle}>Contact Number</label>
                      <input
                        type="tel"
                        style={fieldStyle}
                        value={contact.phone}
                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        placeholder="074 193 7539"
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email</label>
                      <input
                        type="email"
                        style={fieldStyle}
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Suburb</label>
                    <input style={fieldStyle} value={contact.suburb} onChange={(e) => setContact({ ...contact, suburb: e.target.value })} />
                  </div>
                  {error && <p style={{ color: "#B3462C", fontSize: 14, margin: 0 }}>{error}</p>}
                  <div style={{ display: "flex", gap: "12px" }}>
                    <button onClick={() => setStep(1)} style={secondaryBtn} disabled={submitting}>
                      Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      style={{ ...primaryBtn, opacity: submitting ? 0.6 : 1, cursor: submitting ? "not-allowed" : "pointer" }}
                      disabled={submitting}
                    >
                      {submitting ? "Sending…" : "Send Request"}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
