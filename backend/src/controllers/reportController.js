const prisma = require('../utils/prisma')

const getReportSummary = async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      orderBy: { generatedAt: 'desc' },
      take: 8,
    })

    if (!reports.length) {
      return res.json([
        { id: 'r1', title: 'Monthly Vulnerability Scan', date: '2026-07-20', severity: 'High' },
        { id: 'r2', title: 'Incident Response Summary', date: '2026-07-18', severity: 'Critical' },
        { id: 'r3', title: 'Policy Compliance Audit', date: '2026-07-15', severity: 'Low' },
      ])
    }

    res.json(reports.map((report) => ({
      id: report.id,
      title: report.summary,
      date: report.generatedAt.toISOString().slice(0, 10),
      severity: report.summary.includes('Critical') ? 'Critical' : report.summary.includes('High') ? 'High' : 'Medium',
    })))
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const generateReport = async (req, res) => {
  try {
    const summary = req.body.summary || 'Generated incident insight report for the latest simulation run.'
    const latestSimulation = await prisma.simulationRun.findFirst({ orderBy: { startedAt: 'desc' } })

    if (!latestSimulation) {
      return res.status(404).json({ message: 'No simulation exists to generate a report for.' })
    }

    const report = await prisma.report.create({
      data: {
        summary,
        simulation: { connect: { id: latestSimulation.id } },
      },
    })

    res.status(201).json({ id: report.id, title: report.summary, date: report.generatedAt.toISOString().slice(0, 10), severity: 'Medium' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { getReportSummary, generateReport }
