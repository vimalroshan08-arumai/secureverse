const jwt = require('jsonwebtoken')

const JWT_EXPIRES_IN = '7d'

const getSecret = () => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be set to at least 32 characters.')
  }
  return process.env.JWT_SECRET
}

const signToken = (user) => jwt.sign({ id: user.id, email: user.email }, getSecret(), { expiresIn: JWT_EXPIRES_IN })

const verifyToken = (token) => jwt.verify(token, getSecret())

module.exports = { signToken, verifyToken }
