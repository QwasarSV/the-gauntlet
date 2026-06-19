// On-time rate by region, drawn with plain CSS bars (no chart library, so the
// build stays tiny and reliable). This view is computed correctly — if it
// disagrees with the headline on-time rate, trust the disagreement and dig in.

export default function TrendChart({ regions }) {
  return (
    <section className="panel">
      <h2 className="panel-title">On-time rate by region</h2>
      <div className="bars">
        {regions.map((r) => {
          const pct = Math.round(r.rate * 100)
          const danger = r.rate < 0.85
          return (
            <div className="bar-row" key={r.region}>
              <div className="bar-label">{r.region}</div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${danger ? 'bar-danger' : ''}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="bar-value">
                {pct}% <span className="bar-count">({r.total.toLocaleString()})</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
