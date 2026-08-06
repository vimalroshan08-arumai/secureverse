const prisma = require('../utils/prisma')

const getCurrentSimulation = async (req, res) => {
  try {
    const simulation = await prisma.simulationRun.findFirst({
      orderBy: { startedAt: 'desc' },
      include: { campaign: true, alerts: true, reports: true },
    })

    if (!simulation) {
      return res.json({
        status: 'No active simulation',
        attackSuccessRate: 0,
        detectionDelay: 0,
        campaign: null,
        alerts: [],
        reports: [],
      })
    }

    res.json(simulation)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const startSimulation = async (req, res) => {
  try {
    const successRate = Math.floor(45 + Math.random() * 45)
    const delay = Math.floor(100 + Math.random() * 320)
    const campaignName = `Campaign ${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}`

    const simulation = await prisma.simulationRun.create({
      data: {
        status: 'Running',
        attackSuccessRate: successRate,
        detectionDelay: delay,
        campaign: {
          create: {
            name: campaignName,
            vector: 'Supply chain compromise',
            status: 'Active',
            successRate,
          },
        },
        alerts: {
          create: [
            { sensor: 'Controller A3', anomalyScore: 92 },
            { sensor: 'Sensor T2', anomalyScore: 81 },
            { sensor: 'Data Bus B1', anomalyScore: 66 },
          ],
        },
        reports: {
          create: [
            { summary: 'Initial vulnerability scan detected several anomalous activity signatures.' },
          ],
        },
      },
      include: { campaign: true, alerts: true, reports: true },
    })

    res.status(201).json(simulation)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const getCampaignHistory = async (req, res) => {
  try {
    const history = await prisma.simulationRun.findMany({
      orderBy: { startedAt: 'desc' },
      take: 8,
      include: { campaign: true },
    })

    res.json(history)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { getCurrentSimulation, startSimulation, getCampaignHistory }
