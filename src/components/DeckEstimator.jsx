import { useState } from "react";
import { Link } from "react-router-dom";
import { deckingOptions, formatRand } from "../data/evalast";

const WEED_GUARD_RATE = 80;

// Area × the published rate for each option. An indication only; the site visit sets the real price.
export function DeckEstimator() {
  const [area, setArea] = useState("20");
  const [weedGuard, setWeedGuard] = useState(false);

  const m2 = Math.min(Math.max(parseFloat(area) || 0, 0), 1000);
  const sliderValue = Math.min(Math.max(m2, 5), 120);
  const ready = m2 > 0;
  const quoteDetails = `Decking enquiry: about ${m2} m².`;

  return (
    <div className="sx-est">
      <div className="sx-est__panel">
        <label htmlFor="est-area">Deck area, in m²</label>
        <input
          id="est-area"
          className="sx-est__number"
          type="number"
          inputMode="decimal"
          min="0"
          max="1000"
          step="1"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
        <input
          type="range"
          aria-label="Deck area slider"
          min="5"
          max="120"
          step="1"
          value={sliderValue}
          onChange={(e) => setArea(e.target.value)}
        />
        <label className="sx-est__check">
          <input type="checkbox" checked={weedGuard} onChange={(e) => setWeedGuard(e.target.checked)} />
          <span>Add a weed guard (Bidim) under the deck, R{WEED_GUARD_RATE} per m²</span>
        </label>
      </div>

      <div>
        <div className="sx-est__rows">
          {deckingOptions.map((o) => {
            const rate = o.rate + (weedGuard ? WEED_GUARD_RATE : 0);
            return (
              <div className="sx-est__row" key={o.id}>
                <b>{o.name}</b>
                <span>
                  {formatRand(rate)} / m²{ready ? ` × ${m2} m²` : ""}
                </span>
                <strong>{ready ? formatRand(rate * m2) : "—"}</strong>
              </div>
            );
          })}
        </div>
        <p className="sx-note" style={{ margin: "20px 0 28px" }}>
          An indication only, for a normal flat site. Raised decks, decks over pools, excavation and travel are added after we have seen the
          site, and the final price is confirmed in writing after a site visit.
        </p>
        <Link
          className="sx-btn"
          to={`/contact?service=HardScape&details=${encodeURIComponent(ready ? quoteDetails : "Decking enquiry.")}`}
        >
          Request a quote{ready ? ` for ${m2} m²` : ""}
        </Link>
      </div>
    </div>
  );
}
