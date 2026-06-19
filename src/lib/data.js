import { mulberry32 } from './prng.js'

// ---------------------------------------------------------------------------
// Simulated "production" data feed for the Helios delivery network.
//
// In a real system this would come from an API. Here we generate it on the
// client, seeded, so every load reproduces the SAME incident. Think of this as
// the data your dashboard received from the upstream service at the moment the
// incident began. You should NOT need to edit this file to fix the incident —
// the bugs live in config.js, lib/metrics.js, lib/monitoring.js and App.jsx.
//
// Scale note: this generates several thousand deliveries and ~3x as many
// tracking events on purpose. The volume is realistic for a regional network
// and it is what makes a slow algorithm actually feel slow.
// ---------------------------------------------------------------------------

const REGIONS = ['North', 'South', 'East', 'West', 'Central']
const CARRIERS = ['SwiftLine', 'NovaFreight', 'BluePath', 'Ironhaul']
const SEED = 20260619

// How many deliveries to simulate. Tuned so the dashboard has real work to do.
export const DELIVERY_COUNT = 4000

// The SLA every delivery is measured against (minutes). The *real* SLA also
// lives in config.js; this is just used while fabricating plausible data.
const NOMINAL_SLA_MIN = 120

export function generateData(now = Date.now()) {
  const rand = mulberry32(SEED)
  const deliveries = []
  const events = []

  for (let i = 0; i < DELIVERY_COUNT; i++) {
    const id = `DLV-${1000 + i}`
    const region = REGIONS[Math.floor(rand() * REGIONS.length)]
    const carrier = CARRIERS[Math.floor(rand() * CARRIERS.length)]

    // The incident: roughly 40% of recent deliveries are running late.
    // A healthy network would be ~5-10% late. The dashboard SHOULD make this
    // obvious — if it doesn't, something is wrong with how it computes things.
    const isLate = rand() < 0.4
    const slaMin = NOMINAL_SLA_MIN
    const actualMin = isLate
      ? slaMin + Math.floor(rand() * 90) + 5 // 5..95 min over SLA
      : Math.floor(rand() * slaMin * 0.8) + 10 // comfortably under SLA

    // Completed somewhere in the last ~6 hours. The most recent delivery
    // finished a while ago — the feed has effectively stopped updating, which
    // is one of the symptoms operators reported.
    const completedAgoMin = 47 + Math.floor(rand() * 320)
    const completedAt = now - completedAgoMin * 60_000

    const status = rand() < 0.04 ? 'cancelled' : 'completed'

    deliveries.push({
      id,
      region,
      carrier,
      slaMin,
      actualMin,
      status,
      completedAt,
    })

    // Each delivery emits 2-4 tracking events (pickup, scans, dropoff).
    const eventCount = 2 + Math.floor(rand() * 3)
    for (let e = 0; e < eventCount; e++) {
      events.push({
        deliveryId: id,
        type: e === 0 ? 'pickup' : e === eventCount - 1 ? 'dropoff' : 'scan',
        at: completedAt - (eventCount - e) * 8 * 60_000,
        region,
      })
    }
  }

  return { deliveries, events, generatedAt: now }
}
