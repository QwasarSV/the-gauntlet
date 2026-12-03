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
  const [feed] = useState(() => generateData())
  const { deliveries, events } = feed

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

  const t0 = performance.now()

  let enriched = []
  try {
    enriched = enrichDeliveries(deliveries, events)
  } catch (err) {
  }

  const kpis = computeKpis(enriched, CONFIG)
  const freshness = computeFreshness(deliveries, now)
  const regions = onTimeByRegion(enriched, CONFIG)

  const renderMs = Math.round(performance.now() - t0)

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
