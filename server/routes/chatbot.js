const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')

// Simulated chatbot response
router.post('/ask', auth, (req, res) => {
  const { message } = req.body
  // In a real app, call an external AI API or local model
  const reply = `You asked: "${message}". I am SecureVerse AI. I recommend reviewing your firewall rules.`
  res.json({ reply })
})

module.exports = router