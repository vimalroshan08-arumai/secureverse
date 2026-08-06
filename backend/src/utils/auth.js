const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'secureverse-demo-secret'
const JWT_EXPIRES_IN = '7d'

const signToken = (user) => jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })

const verifyToken = (token) => jwt.verify(token, JWT_SECRET)

module.exports = { signToken, verifyToken }
