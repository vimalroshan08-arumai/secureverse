const express = require('express')
const asyncHandler = require('../middleware/asyncHandler')
const { getCurrentSimulation, startSimulation, getCampaignHistory } = require('../controllers/simulationController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()
router.get('/current', protect, asyncHandler(getCurrentSimulation))
router.post('/start', protect, asyncHandler(startSimulation))
router.get('/history', protect, asyncHandler(getCampaignHistory))

module.exports = router
