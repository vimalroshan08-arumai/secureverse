const express = require('express')
const { getCurrentSimulation, startSimulation, getCampaignHistory } = require('../controllers/simulationController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()
router.get('/current', protect, getCurrentSimulation)
router.post('/start', protect, startSimulation)
router.get('/history', protect, getCampaignHistory)

module.exports = router
