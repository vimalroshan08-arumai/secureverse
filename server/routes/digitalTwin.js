const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')

router.get('/status', auth, (req, res) => {
  res.json({
    connected: true,
    sensors: {
      temperature: (Math.random() * 30 + 20).toFixed(1),
      pressure: (Math.random() * 50 + 100).toFixed(1),
      flow: (Math.random() * 10 + 5).toFixed(2)
    }
  })
})

module.exports = router