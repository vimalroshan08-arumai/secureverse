const statusValue = document.getElementById('status-value')
const successValue = document.getElementById('success-value')
const delayValue = document.getElementById('delay-value')
const alertsList = document.getElementById('alerts-list')
const reportsList = document.getElementById('reports-list')
const historyList = document.getElementById('history-list')
const startSimulationButton = document.getElementById('start-simulation')
const generateReportButton = document.getElementById('generate-report')
const logoutButton = document.getElementById('logout')
const dashboardMessage = document.getElementById('dashboard-message')

const fetchJson = async (url, options = {}) => {
  const res = await fetch(url, { ...options, credentials: 'include' })
  const body = await res.json()
  if (!res.ok) {
    const error = new Error(body.message || `Request failed: ${res.status}`)
    error.status = res.status
    throw error
  }
  return body
}

const renderList = (element, items, renderItem, emptyMessage) => {
  element.replaceChildren()
  if (!items.length) {
    const item = document.createElement('li')
    item.textContent = emptyMessage
    element.append(item)
    return
  }
  items.forEach((value) => element.append(renderItem(value)))
}

const loadDashboard = async () => {
  try {
    await fetchJson('/api/auth/me')
    const [summary, alerts, reports, history] = await Promise.all([
      fetchJson('/api/simulations/current'),
      fetchJson('/api/alerts/current'),
      fetchJson('/api/reports/summary'),
      fetchJson('/api/simulations/history'),
    ])

    statusValue.textContent = summary.status || 'Unknown'
    successValue.textContent = `${summary.attackSuccessRate ?? 0}%`
    delayValue.textContent = `${summary.detectionDelay ?? 0} ms`
    renderList(alertsList, alerts, (alert) => {
      const item = document.createElement('li')
      const severity = document.createElement('strong')
      severity.textContent = `${alert.severity}: `
      item.append(severity, document.createTextNode(alert.message))
      return item
    }, 'No recent alerts. Start a synthetic simulation to generate sample alerts.')
    renderList(reportsList, reports, (report) => {
      const item = document.createElement('li')
      item.textContent = `${report.title} — ${report.severity} — ${report.date}`
      return item
    }, 'No reports available.')
    renderList(historyList, history, (simulation) => {
      const item = document.createElement('li')
      item.textContent = `${simulation.campaign?.name || 'Campaign'} — ${simulation.status} — Success ${simulation.attackSuccessRate}%`
      return item
    }, 'No simulation history available.')
    dashboardMessage.textContent = 'All activity shown here is synthetic demo data.'
    dashboardMessage.classList.remove('has-error')
  } catch (err) {
    if (err.status === 401) {
      window.location.href = '/signin.html'
      return
    }
    dashboardMessage.textContent = err.message || 'Unable to load dashboard data.'
    dashboardMessage.classList.add('has-error')
  }
}

const startSimulation = async () => {
  try {
    startSimulationButton.disabled = true
    await fetchJson('/api/simulations/start', { method: 'POST' })
    dashboardMessage.textContent = 'Synthetic simulation started.'
    await loadDashboard()
  } catch (err) {
    dashboardMessage.textContent = err.message || 'Unable to start the simulation.'
    dashboardMessage.classList.add('has-error')
  } finally {
    startSimulationButton.disabled = false
  }
}

const generateReport = async () => {
  try {
    generateReportButton.disabled = true
    await fetchJson('/api/reports/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ summary: 'Generated incident insight report for the latest simulated attack.' }),
    })
    dashboardMessage.textContent = 'Report generated.'
    await loadDashboard()
  } catch (err) {
    dashboardMessage.textContent = err.message || 'Unable to generate the report.'
    dashboardMessage.classList.add('has-error')
  } finally {
    generateReportButton.disabled = false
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
loadDashboard()
