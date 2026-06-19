// A sample of recent deliveries. Shows the raw truth per row (actual vs SLA),
// which is useful for spot-checking whether the aggregate numbers above are
// telling the truth.

export default function DeliveryTable({ deliveries }) {
  const sample = deliveries.slice(0, 40)

  return (
    <section className="panel">
      <h2 className="panel-title">Recent deliveries (sample of 40)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Region</th>
              <th>Carrier</th>
              <th>Actual</th>
              <th>SLA</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sample.map((d) => {
              const late = d.status === 'completed' && d.actualMin > d.slaMin
              return (
                <tr key={d.id} className={late ? 'row-late' : ''}>
                  <td>{d.id}</td>
                  <td>{d.region}</td>
                  <td>{d.carrier}</td>
                  <td>{d.actualMin} min</td>
                  <td>{d.slaMin} min</td>
                  <td>
                    {d.status === 'cancelled' ? (
                      <span className="tag tag-muted">cancelled</span>
                    ) : late ? (
                      <span className="tag tag-late">late</span>
                    ) : (
                      <span className="tag tag-ok">on time</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
