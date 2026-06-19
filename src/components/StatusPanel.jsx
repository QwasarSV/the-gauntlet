// The monitoring panel. It only reflects what App hands it: if alerts are never
// computed and errors are never logged, this panel will cheerfully report that
// everything is fine. That is the point — monitoring you can't trust is worse
// than no monitoring, because it tells you to stop looking.

function metric(label, value, danger) {
  return (
    <div className={`metric ${danger ? 'metric-danger' : ''}`}>
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
    </div>
  )
}

export default function StatusPanel({ renderMs, kpis, freshness, alerts, errorLog, config }) {
  const healthy = alerts.length === 0
  const slowRefresh = renderMs > 100
  const stale = freshness.ageMinutes > config.STALE_DATA_MINUTES

  return (
    <section className={`status-panel ${healthy ? 'ok' : 'degraded'}`}>
      <div className="status-headline">
        <span className="status-dot" />
        <span className="status-text">
          {healthy ? 'ALL SYSTEMS OPERATIONAL' : 'INCIDENT — SERVICE DEGRADED'}
        </span>
        <span className="status-sub">
          {alerts.length} active alert{alerts.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="metric-row">
        {metric('Recompute time', `${renderMs} ms`, slowRefresh)}
        {metric('On-time rate', `${(kpis.onTimeRate * 100).toFixed(0)}%`, false)}
        {metric('Late deliveries', kpis.lateCount.toLocaleString(), kpis.lateCount > 0)}
        {metric('Feed age', `${freshness.ageMinutes} min`, stale)}
        {metric('Errors logged', errorLog.length, errorLog.length > 0)}
      </div>

      {alerts.length > 0 && (
        <ul className="alert-list">
          {alerts.map((a, i) => (
            <li key={i} className={`alert alert-${a.level}`}>
              <strong>{a.level.toUpperCase()}</strong> — {a.message}
            </li>
          ))}
        </ul>
      )}

      {errorLog.length > 0 && (
        <ul className="error-list">
          {errorLog.slice(-5).map((e, i) => (
            <li key={i} className="error-entry">
              [{e.context}] {e.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
