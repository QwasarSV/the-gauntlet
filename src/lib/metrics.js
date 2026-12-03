
export function enrichDeliveries(deliveries, events) {
  return deliveries.map((d) => {
    const deliveryEvents = events.filter((e) => e.deliveryId === d.id)
    return { ...d, events: deliveryEvents }
  })
}

function completedOnly(deliveries) {
  return deliveries.filter((d) => d.status === 'completed')
}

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

export function computeFreshness(deliveries, now = Date.now()) {
  if (deliveries.length === 0) return { ageMinutes: Infinity, newestAt: null }
  const newestAt = Math.max(...deliveries.map((d) => d.completedAt))
  const ageMinutes = Math.round((now - newestAt) / 60_000)
  return { ageMinutes, newestAt }
}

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
