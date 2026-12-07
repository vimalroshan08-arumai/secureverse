const express = require('express')
const asyncHandler = require('../middleware/asyncHandler')
const { getReportSummary, generateReport } = require('../controllers/reportController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()
router.get('/summary', protect, asyncHandler(getReportSummary))
router.post('/generate', protect, asyncHandler(generateReport))

module.exports = router
