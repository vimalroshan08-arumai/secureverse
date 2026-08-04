import './Dashboard.css'

const cards = [
  { title: 'Active Threats', value: 12, color: '#ff4d4d' },
  { title: 'Systems Monitored', value: 347, color: '#4dff4d' },
  { title: 'Incidents Today', value: 3, color: '#ffaa00' },
  { title: 'Compliance Score', value: '98%', color: '#4da6ff' }
]

const DashboardCards = () => {
  return (
    <div className="dashboard-cards">
      {cards.map((card, idx) => (
        <div key={idx} className="card" style={{ borderTop: `4px solid ${card.color}` }}>
          <h3>{card.title}</h3>
          <p className="card-value" style={{ color: card.color }}>{card.value}</p>
        </div>
      ))}
    </div>
  )
}

export default DashboardCards