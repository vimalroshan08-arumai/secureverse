const bcrypt = require('bcrypt')
const prisma = require('../utils/prisma')
const { signToken } = require('../utils/auth')

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

const signup = async (req, res) => {
  const { email, password } = req.body || {}
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || normalizedEmail.length > 254) {
    return res.status(400).json({ message: 'Enter a valid email address.' })
  }
  if (typeof password !== 'string' || password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(400).json({ message: 'Password must be at least 12 characters and no more than 72 bytes.' })
  }

  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } })
  if (existing) return res.status(409).json({ message: 'An account with that email already exists.' })

  const hashed = await bcrypt.hash(password, 10)
  let user
  try {
    user = await prisma.user.create({
      data: { email: normalizedEmail, password: hashed, role: 'analyst' },
    })
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({ message: 'An account with that email already exists.' })
    }
    throw error
  }

  const token = signToken(user)
  res.cookie('token', token, cookieOptions)
  res.json({ user: { id: user.id, email: user.email, role: user.role } })
}

const signin = async (req, res) => {
  const { email, password } = req.body || {}
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email and password are required.' })
  }
  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } })
  if (!user) return res.status(401).json({ message: 'Invalid credentials' })

  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) return res.status(401).json({ message: 'Invalid credentials' })

  const token = signToken(user)
  res.cookie('token', token, cookieOptions)
  res.json({ user: { id: user.id, email: user.email, role: user.role } })
}

const logout = async (_req, res) => {
  res.clearCookie('token', cookieOptions)
  res.json({ message: 'Logged out' })
}

const currentUser = async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } })
  if (!user) return res.status(404).json({ message: 'User not found' })
  res.json({ user: { id: user.id, email: user.email, role: user.role } })
}

module.exports = { signup, signin, logout, currentUser }
