// Headline numbers. Watch how these relate to each other — a healthy on-time
// rate sitting next to a large late count is a contradiction, and contradictions
// are clues.

export default function KpiCards({ kpis, config }) {
  const cards = [
    { label: 'Total deliveries', value: kpis.totalDeliveries.toLocaleString() },
    { label: 'Completed', value: kpis.completed.toLocaleString() },
    { label: 'On-time rate', value: `${(kpis.onTimeRate * 100).toFixed(0)}%` },
    { label: 'On-time count', value: kpis.onTimeCount.toLocaleString() },
    { label: 'Late deliveries', value: kpis.lateCount.toLocaleString() },
    { label: 'Avg delivery time', value: `${kpis.avgDeliveryMin.toFixed(0)} min` },
    { label: 'SLA target', value: `${config.SLA_MINUTES} min` },
    { label: 'Cancelled', value: kpis.cancelled.toLocaleString() },
  ]

  return (
    <section className="kpi-cards">
      {cards.map((c) => (
        <div className="kpi-card" key={c.label}>
          <div className="kpi-value">{c.value}</div>
          <div className="kpi-label">{c.label}</div>
        </div>
      ))}
    </section>
  )
}
