const prisma = require('../utils/prisma')

const getCurrentAlerts = async (req, res) => {
  const alerts = await prisma.alert.findMany({
    orderBy: { timestamp: 'desc' },
    take: 8,
  })

  res.json(alerts.map((alert) => ({
    id: alert.id,
    severity: alert.anomalyScore > 85 ? 'Critical' : alert.anomalyScore > 70 ? 'High' : 'Medium',
    message: `${alert.sensor} reported anomaly score ${alert.anomalyScore.toFixed(0)}`,
    timestamp: alert.timestamp,
  })))
}

const streamAlerts = (req, res) => {
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  })
  res.flushHeaders()

  const sendAlert = () => {
    const alert = {
      id: `live-${Date.now()}`,
      severity: ['Critical', 'High', 'Medium'][Math.floor(Math.random() * 3)],
      message: ['Unexpected credential use on Control Node C1', 'Abnormal data flow detected in Sensor Cluster T4', 'Integrity check failed on gateway module'][Math.floor(Math.random() * 3)],
      timestamp: new Date().toISOString(),
    }
    res.write(`data: ${JSON.stringify(alert)}\n\n`)
  }

  const interval = setInterval(sendAlert, 6000)
  sendAlert()

  req.on('close', () => {
    clearInterval(interval)
    res.end()
  })
}

module.exports = { getCurrentAlerts, streamAlerts }
