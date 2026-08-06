const express = require('express')
const { getReportSummary, generateReport } = require('../controllers/reportController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()
router.get('/summary', protect, getReportSummary)
router.post('/generate', protect, generateReport)

module.exports = router
