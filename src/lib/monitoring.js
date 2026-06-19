// ===========================================================================
// Helios Ops — monitoring & alerting
//
// This module knows HOW to evaluate alerts. Whether anything actually CALLS it,
// and whether errors are ever surfaced, is decided in App.jsx. One of the four
// incident issues is that monitoring was never wired up: this logic exists but
// the dashboard ignores it, and errors during refresh are silently swallowed.
// ===========================================================================

// Given the current KPIs and feed freshness, return the list of alerts that
// SHOULD be firing right now. An empty array means "all clear".
//
// This function is correct. The question is whether App ever calls it — and
// whether the thresholds in config.js let it ever return anything.
export function evaluateAlerts(kpis, freshness, config) {
  const alerts = []

  if (kpis.onTimeRate < config.ALERT_ONTIME_THRESHOLD) {
    alerts.push({
      level: 'critical',
      message: `On-time rate ${(kpis.onTimeRate * 100).toFixed(0)}% is below the ${(
        config.ALERT_ONTIME_THRESHOLD * 100
      ).toFixed(0)}% threshold`,
    })
  }

  if (freshness.ageMinutes > config.STALE_DATA_MINUTES) {
    alerts.push({
      level: 'warning',
      message: `Feed is stale: newest data is ${freshness.ageMinutes} min old (limit ${config.STALE_DATA_MINUTES} min)`,
    })
  }

  return alerts
}

// Format a caught error for the on-screen error log. Monitoring is only useful
// if failures become visible — using this is how App turns a swallowed
// exception into something an operator can see.
export function toErrorEntry(error, context) {
  return {
    at: Date.now(),
    context,
    message: error && error.message ? error.message : String(error),
  }
}
