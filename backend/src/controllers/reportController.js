const prisma = require('../utils/prisma')

const getReportSummary = async (req, res) => {
  const reports = await prisma.report.findMany({
    orderBy: { generatedAt: 'desc' },
    take: 8,
  })

  res.json(reports.map((report) => ({
    id: report.id,
    title: report.summary,
    date: report.generatedAt.toISOString().slice(0, 10),
    severity: report.summary.includes('Critical') ? 'Critical' : report.summary.includes('High') ? 'High' : 'Medium',
  })))
}

const generateReport = async (req, res) => {
  const { summary } = req.body || {}
  if (summary !== undefined && (typeof summary !== 'string' || summary.trim().length === 0 || summary.length > 500)) {
    return res.status(400).json({ message: 'Summary must contain 1 to 500 characters.' })
  }
  const reportSummary = summary?.trim() || 'Generated incident insight report for the latest simulation run.'
  const latestSimulation = await prisma.simulationRun.findFirst({ orderBy: { startedAt: 'desc' } })

  if (!latestSimulation) {
    return res.status(404).json({ message: 'No simulation exists to generate a report for.' })
  }

  const report = await prisma.report.create({
    data: {
      summary: reportSummary,
      simulation: { connect: { id: latestSimulation.id } },
    },
  })

  res.status(201).json({ id: report.id, title: report.summary, date: report.generatedAt.toISOString().slice(0, 10), severity: 'Medium' })
}

module.exports = { getReportSummary, generateReport }
