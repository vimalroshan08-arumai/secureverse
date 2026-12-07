require('dotenv').config()

const bcrypt = require('bcrypt')
const prisma = require('../src/utils/prisma')

async function main() {
  const passwordHash = await bcrypt.hash('Demo123!', 10)

  await prisma.user.upsert({
    where: { email: 'demo@secureverse.com' },
    update: {},
    create: {
      email: 'demo@secureverse.com',
      password: passwordHash,
      role: 'analyst',
    },
  })

  const campaign = await prisma.attackCampaign.upsert({
    where: { name: 'Initial Demo Campaign' },
    update: {},
    create: {
      name: 'Initial Demo Campaign',
      vector: 'Firmware tampering',
      status: 'Completed',
      successRate: 68,
    },
  })

  const simulation = await prisma.simulationRun.upsert({
    where: { id: 'secureverse-initial-demo-run' },
    update: {},
    create: {
      id: 'secureverse-initial-demo-run',
      status: 'Running',
      attackSuccessRate: 68,
      detectionDelay: 234,
      campaign: { connect: { id: campaign.id } },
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
          { summary: 'Incident response summary generated for the initial campaign.' },
        ],
      },
    },
  })

  console.log('Development seed complete', { user: 'demo@secureverse.com', simulation: simulation.id })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
