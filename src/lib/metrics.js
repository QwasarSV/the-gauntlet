// ===========================================================================
// Helios Ops — metrics engine
//
// Turns the raw delivery + event feed into the numbers the dashboard shows.
// Two of the four incident issues live in this file. The symptoms operators
// reported: "the dashboard freezes for several seconds every refresh" and
// "the headline numbers don't agree with each other."
// ===========================================================================

// Attach each delivery's tracking events to the delivery record.
//
// For every delivery, this scans the ENTIRE events list to find matches. With
// a few thousand deliveries and ~3x as many events, that is millions of
// comparisons — and App re-runs it on every refresh. This is the performance
// bottleneck. The output is correct; the cost is not.
//
// (Hint for later: an index/lookup keyed by deliveryId turns this from
// O(deliveries x events) into O(deliveries + events).)
export function enrichDeliveries(deliveries, events) {
  return deliveries.map((d) => {
    const deliveryEvents = events.filter((e) => e.deliveryId === d.id)
    return { ...d, events: deliveryEvents }
  })
}

// Only completed deliveries count toward the SLA. Cancelled ones are excluded.
function completedOnly(deliveries) {
  return deliveries.filter((d) => d.status === 'completed')
}

// Count how many completed deliveries beat the SLA.
//
// A delivery is on time when its actual minutes are at or under the SLA
// (slaMinutes). Notice what the comparison below actually checks. completedAt
// is an epoch-millisecond timestamp, not a duration — so this predicate is
// effectively always true and the on-time rate pins at ~100%, even while
// "Late deliveries" climbs. When two headline numbers tell opposite stories,
// one of them is computed wrong. (slaMinutes is passed in for a reason.)
function countOnTime(completed, slaMinutes) {
  return completed.filter((d) => d.actualMin <= d.completedAt).length
}

export function computeKpis(enriched, config) {
  const completed = completedOnly(enriched)
  const total = completed.length

  const onTimeCount = countOnTime(completed, config.SLA_MINUTES)
  const lateCount = completed.filter((d) => d.actualMin > config.SLA_MINUTES).length

  const onTimeRate = total === 0 ? 1 : onTimeCount / total

  const avgDeliveryMin =
    total === 0
      ? 0
      : completed.reduce((sum, d) => sum + d.actualMin, 0) / total

  return {
    totalDeliveries: enriched.length,
    completed: total,
    cancelled: enriched.length - total,
    onTimeCount,
    lateCount,
    onTimeRate,
    avgDeliveryMin,
  }
}

// How fresh is the feed? Returns the age (in minutes) of the most recent
// completed delivery. Used by the monitoring layer to decide staleness.
export function computeFreshness(deliveries, now = Date.now()) {
  if (deliveries.length === 0) return { ageMinutes: Infinity, newestAt: null }
  const newestAt = Math.max(...deliveries.map((d) => d.completedAt))
  const ageMinutes = Math.round((now - newestAt) / 60_000)
  return { ageMinutes, newestAt }
}

// On-time rate bucketed by region — feeds the trend chart.
export function onTimeByRegion(enriched, config) {
  const byRegion = {}
  for (const d of completedOnly(enriched)) {
    if (!byRegion[d.region]) byRegion[d.region] = { onTime: 0, total: 0 }
    byRegion[d.region].total += 1
    if (d.actualMin <= config.SLA_MINUTES) byRegion[d.region].onTime += 1
  }
  return Object.entries(byRegion)
    .map(([region, v]) => ({
      region,
      rate: v.total === 0 ? 0 : v.onTime / v.total,
      total: v.total,
    }))
    .sort((a, b) => a.region.localeCompare(b.region))
}
