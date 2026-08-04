import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Mon', threats: 4 },
  { name: 'Tue', threats: 7 },
  { name: 'Wed', threats: 2 },
  { name: 'Thu', threats: 9 },
  { name: 'Fri', threats: 5 },
  { name: 'Sat', threats: 3 },
  { name: 'Sun', threats: 6 }
]

const DashboardCharts = () => {
  return (
    <div className="dashboard-chart">
      <h3>Weekly Threat Activity</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip />
          <Bar dataKey="threats" fill="#ff4d4d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default DashboardCharts