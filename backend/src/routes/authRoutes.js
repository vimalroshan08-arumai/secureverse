const express = require('express')
const { signup, signin, logout, currentUser } = require('../controllers/authController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()
router.post('/signup', signup)
router.post('/signin', signin)
router.post('/logout', logout)
router.get('/me', protect, currentUser)

module.exports = router
