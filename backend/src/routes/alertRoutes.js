const express = require('express')
const asyncHandler = require('../middleware/asyncHandler')
const { getCurrentAlerts, streamAlerts } = require('../controllers/alertController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()
router.get('/current', protect, asyncHandler(getCurrentAlerts))
router.get('/stream', protect, streamAlerts)

module.exports = router
