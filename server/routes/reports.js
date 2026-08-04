const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')

router.get('/', auth, (req, res) => {
  // Mock reports
  res.json([
    { id: 1, title: 'Monthly Vulnerability Scan', date: '2026-07-20', severity: 'High' },
    { id: 2, title: 'Incident Response Report', date: '2026-07-18', severity: 'Critical' },
    { id: 3, title: 'Compliance Audit', date: '2026-07-15', severity: 'Low' }
  ])
})

module.exports = router