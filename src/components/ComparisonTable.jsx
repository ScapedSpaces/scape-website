import { deckingOptions, comparisonRows } from "../data/evalast";

export function ComparisonTable() {
  return (
    <>
      <p className="sx-note sx-swipe">Swipe sideways to compare →</p>
      <div className="sx-tablewrap">
        <table className="sx-table">
          <caption className="sx-sr">Decking options compared, side by side</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="sx-eyebrow" style={{ margin: 0 }}>
                  Compare
                </span>
              </th>
              {deckingOptions.map((o) => (
                <th scope="col" key={o.id}>
                  <small>{o.family}</small>
                  {o.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr key={row.key}>
                <th scope="row">{row.label}</th>
                {deckingOptions.map((o) => (
                  <td key={o.id} className={row.strong ? "is-strong" : undefined}>
                    {row.format ? row.format(o) : o[row.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
