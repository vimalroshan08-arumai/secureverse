const express = require('express')
const asyncHandler = require('../middleware/asyncHandler')
const { signup, signin, logout, currentUser } = require('../controllers/authController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()
router.post('/signup', asyncHandler(signup))
router.post('/signin', asyncHandler(signin))
router.post('/logout', logout)
router.get('/me', protect, asyncHandler(currentUser))

module.exports = router
