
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

export function toErrorEntry(error, context) {
  return {
    at: Date.now(),
    context,
    message: error && error.message ? error.message : String(error),
  }
}
