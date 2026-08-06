const { verifyToken } = require('../utils/auth')

const protect = (req, res, next) => {
  const token = req.cookies?.token
  if (!token) return res.status(401).json({ message: 'Not authorized' })

  try {
    const decoded = verifyToken(token)
    req.user = decoded
    next()
  } catch (err) {
    res.status(401).json({ message: 'Token invalid' })
  }
}

module.exports = { protect }
