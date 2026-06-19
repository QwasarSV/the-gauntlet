// Tiny seeded pseudo-random generator (mulberry32).
// Seeded so the "production data" is identical on every load and for every
// student — the incident is reproducible. This file is infrastructure for the
// simulation; you should not need to touch it to solve the incident.
export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
