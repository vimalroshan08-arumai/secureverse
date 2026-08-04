import DashboardCards from '../components/Dashboard/DashboardCards'
import DashboardCharts from '../components/Dashboard/DashboardCharts'

const Dashboard = () => {
  return (
    <div>
      <h1 style={{ marginBottom: '1.5rem' }}>Security Dashboard</h1>
      <DashboardCards />
      <DashboardCharts />
    </div>
  )
}

export default Dashboard