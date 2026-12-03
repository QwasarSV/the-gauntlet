import { mulberry32 } from './prng.js'


const REGIONS = ['North', 'South', 'East', 'West', 'Central']
const CARRIERS = ['SwiftLine', 'NovaFreight', 'BluePath', 'Ironhaul']
const SEED = 20260619

export const DELIVERY_COUNT = 4000

const NOMINAL_SLA_MIN = 120

export function generateData(now = Date.now()) {
  const rand = mulberry32(SEED)
  const deliveries = []
  const events = []

  for (let i = 0; i < DELIVERY_COUNT; i++) {
    const id = `DLV-${1000 + i}`
    const region = REGIONS[Math.floor(rand() * REGIONS.length)]
    const carrier = CARRIERS[Math.floor(rand() * CARRIERS.length)]

    const isLate = rand() < 0.4
    const slaMin = NOMINAL_SLA_MIN
    const actualMin = isLate
      ? slaMin + Math.floor(rand() * 90) + 5 // 5..95 min over SLA
      : Math.floor(rand() * slaMin * 0.8) + 10 // comfortably under SLA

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
