const prisma = require('../utils/prisma')

const getCurrentSimulation = async (req, res) => {
  const simulation = await prisma.simulationRun.findFirst({
    orderBy: { startedAt: 'desc' },
    include: { campaign: true, alerts: true, reports: true },
  })

  if (!simulation) {
    return res.json({
      status: 'No simulation yet',
      attackSuccessRate: 0,
      detectionDelay: 0,
      campaign: null,
      alerts: [],
      reports: [],
    })
  }

  res.json(simulation)
}

const startSimulation = async (req, res) => {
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
}

const getCampaignHistory = async (req, res) => {
  const history = await prisma.simulationRun.findMany({
    orderBy: { startedAt: 'desc' },
    take: 8,
    include: { campaign: true },
  })

  res.json(history)
}

module.exports = { getCurrentSimulation, startSimulation, getCampaignHistory }
