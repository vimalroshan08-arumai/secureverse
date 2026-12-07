const statusValue = document.getElementById('status-value')
const successValue = document.getElementById('success-value')
const delayValue = document.getElementById('delay-value')
const alertsList = document.getElementById('alerts-list')
const reportsList = document.getElementById('reports-list')
const historyList = document.getElementById('history-list')
const startSimulationButton = document.getElementById('start-simulation')
const generateReportButton = document.getElementById('generate-report')
const logoutButton = document.getElementById('logout')

const fetchJson = async (url, options = {}) => {
  const res = await fetch(url, { ...options, credentials: 'include' })
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  return res.json()
}

const renderAlerts = (alerts) => {
  alertsList.innerHTML = alerts.length
    ? alerts.map((alert) => `<li><strong>${alert.severity}:</strong> ${alert.message}</li>`).join('')
    : '<li>No recent alerts.</li>'
}

const renderReports = (reports) => {
  reportsList.innerHTML = reports.length
    ? reports.map((report) => `<li>${report.title} — ${report.severity}</li>`).join('')
    : '<li>No reports available.</li>'
}

const renderHistory = (campaigns) => {
  historyList.innerHTML = campaigns.length
    ? campaigns.map((campaign) => `<li>${campaign.campaign?.name || 'Campaign'} — ${campaign.status} — Success ${campaign.attackSuccessRate}%</li>`).join('')
    : '<li>No campaign history.</li>'
}

const loadDashboard = async () => {
  try {
    const [summary, alerts, reports, history] = await Promise.all([
      fetchJson('/api/simulations/current'),
      fetchJson('/api/alerts/current'),
      fetchJson('/api/reports/summary'),
      fetchJson('/api/simulations/history'),
    ])

    statusValue.textContent = summary.status || 'Unknown'
    successValue.textContent = summary.attackSuccessRate ? `${summary.attackSuccessRate}%` : '—'
    delayValue.textContent = summary.detectionDelay ? `${summary.detectionDelay} ms` : '—'
    renderAlerts(alerts)
    renderReports(reports)
    renderHistory(history)
  } catch (err) {
    statusValue.textContent = 'Unauthorized'
    successValue.textContent = '—'
    delayValue.textContent = '—'
    alertsList.innerHTML = '<li>Sign in at <a href="/signin.html">/signin.html</a></li>'
    reportsList.innerHTML = '<li>Sign in to view reports.</li>'
    historyList.innerHTML = '<li>Sign in to view campaign history.</li>'
  }
}

const startSimulation = async () => {
  try {
    await fetchJson('/api/simulations/start', { method: 'POST' })
    await loadDashboard()
  } catch (err) {
    alert('Unable to start simulation. Refresh and sign in again.')
  }
}

const generateReport = async () => {
  try {
    await fetchJson('/api/reports/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ summary: 'Generated incident insight report for the latest simulated attack.' }),
    })
    await loadDashboard()
  } catch (err) {
    alert('Unable to generate report. Refresh and sign in again.')
  }
}

const logout = async () => {
  try {
    await fetchJson('/api/auth/logout', { method: 'POST' })
  } finally {
    window.location.href = '/signin.html'
  }
}

startSimulationButton.addEventListener('click', startSimulation)
generateReportButton.addEventListener('click', generateReport)
logoutButton.addEventListener('click', logout)
window.addEventListener('DOMContentLoaded', loadDashboard)
