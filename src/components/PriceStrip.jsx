import { Link } from "react-router-dom";
import { deckingOptions, formatRand } from "../data/evalast";

// The five decking rates in one row. Each cell jumps to that option on the decking page.
export function PriceStrip() {
  return (
    <div className="sx-prices">
      {deckingOptions.map((o) => (
        <Link key={o.id} to={`/decking#option-${o.id}`} className="sx-price">
          <span className="sx-price__name">{o.name}</span>
          <div className="sx-price__rate">
            {formatRand(o.rate)} <small>/ m²</small>
          </div>
          <span className="sx-price__meta">{/^\d+/.test(o.warranty) ? `${o.warranty.replace(" years", "-year")} warranty` : o.family}</span>
        </Link>
      ))}
    </div>
  );
}
