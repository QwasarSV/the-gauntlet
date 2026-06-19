// ===========================================================================
// Helios Ops — runtime configuration
//
// These values control SLA targets, what counts as "stale" data, and when the
// monitoring system should raise an alert. In a real deployment this would come
// from environment variables or a config service. One of the four incident
// issues is hiding in this file.
// ===========================================================================

export const CONFIG = {
  // The promised delivery time. A delivery is "on time" if it completes within
  // this many minutes. This value is correct.
  SLA_MINUTES: 120,

  // Raise a CRITICAL alert when the on-time rate drops BELOW this fraction.
  // Example: 0.85 means "alert if fewer than 85% of deliveries are on time."
  //
  // Operators were told alerting was configured, yet no alert ever fired during
  // the incident. Ask yourself: at the current value, what on-time rate would
  // it take to trip this alert?
  ALERT_ONTIME_THRESHOLD: 0.0,

  // Data older than this many minutes is considered STALE, which should raise a
  // warning. The upstream feed stopped ~47 minutes ago, yet no staleness
  // warning appeared. Is this threshold doing what operators think it does?
  STALE_DATA_MINUTES: 9999,

  // How often the dashboard recomputes metrics from the feed (milliseconds).
  REFRESH_INTERVAL_MS: 5000,
}
