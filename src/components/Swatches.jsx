// Colour chips. Colours without a photographed swatch show as a dashed "special order" chip.
export function Swatches({ colours }) {
  return (
    <div className="sx-swatches">
      {colours.map((c) =>
        c.swatch ? (
          <div className="sx-swatch" key={c.name}>
            <span className="sx-swatch__chip" style={{ backgroundImage: `url(${c.swatch})` }} />
            <b>{c.name}</b>
            {c.note && <small>{c.note}</small>}
          </div>
        ) : (
          <div className="sx-swatch sx-swatch--order" key={c.name}>
            <span className="sx-swatch__chip">{c.note || "On request"}</span>
            <b>{c.name}</b>
          </div>
        )
      )}
    </div>
  );
}
