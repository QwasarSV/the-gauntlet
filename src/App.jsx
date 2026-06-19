import { useEffect, useState } from 'react'
import { CONFIG } from './config.js'
import { generateData } from './lib/data.js'
import {
  enrichDeliveries,
  computeKpis,
  computeFreshness,
  onTimeByRegion,
} from './lib/metrics.js'
import { evaluateAlerts, toErrorEntry } from './lib/monitoring.js'
import StatusPanel from './components/StatusPanel.jsx'
import KpiCards from './components/KpiCards.jsx'
import TrendChart from './components/TrendChart.jsx'
import DeliveryTable from './components/DeliveryTable.jsx'

export default function App() {
  // The "production feed" is generated once and never changes — just like a
  // feed that has stopped updating. We keep it in state so the shape matches a
  // real app that would refetch here.
  const [feed] = useState(() => generateData())
  const { deliveries, events } = feed

  // `tick` advances on every refresh interval so the dashboard recomputes and
  // re-renders, the way a live dashboard would on each poll.
  const [tick, setTick] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const [errorLog, setErrorLog] = useState([])

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1)
      setNow(Date.now())
    }, CONFIG.REFRESH_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  // --- Per-refresh compute -------------------------------------------------
  // Everything below re-runs on every single render. We time it so the Status
  // panel can show how long a refresh costs. A healthy dashboard recomputes in
  // a few milliseconds.
  const t0 = performance.now()

  let enriched = []
  try {
    enriched = enrichDeliveries(deliveries, events)
  } catch (err) {
    // Monitoring gap: this swallows the error. Nothing is logged, nothing is
    // shown — an operator would never know a refresh failed. (See setErrorLog
    // / toErrorEntry for how failures are meant to become visible.)
  }

  const kpis = computeKpis(enriched, CONFIG)
  const freshness = computeFreshness(deliveries, now)
  const regions = onTimeByRegion(enriched, CONFIG)

  const renderMs = Math.round(performance.now() - t0)

  // Monitoring gap: alerts are hard-coded to "all clear". The logic that
  // decides which alerts should fire lives in evaluateAlerts() and is never
  // called, so the dashboard can never report a problem.
  const alerts = []

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo">◎</span>
          <div>
            <h1>Helios Ops</h1>
            <p className="subtitle">Regional Delivery Network — Live Dashboard</p>
          </div>
        </div>
        <div className="env-badge">PRODUCTION</div>
      </header>

      <StatusPanel
        renderMs={renderMs}
        kpis={kpis}
        freshness={freshness}
        alerts={alerts}
        errorLog={errorLog}
        config={CONFIG}
      />

      <KpiCards kpis={kpis} config={CONFIG} />

      <div className="grid-2">
        <TrendChart regions={regions} />
        <DeliveryTable deliveries={enriched} />
      </div>

      <footer className="foot">
        Refresh #{tick} · {deliveries.length.toLocaleString()} deliveries ·{' '}
        {events.length.toLocaleString()} tracking events · recompute {renderMs} ms
      </footer>
    </div>
  )
}
