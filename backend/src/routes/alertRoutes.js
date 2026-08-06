const express = require('express')
const { getCurrentAlerts, streamAlerts } = require('../controllers/alertController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()
router.get('/current', protect, getCurrentAlerts)
router.get('/stream', protect, streamAlerts)

module.exports = router
