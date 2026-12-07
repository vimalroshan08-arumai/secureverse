const bcrypt = require('bcrypt')
const prisma = require('../utils/prisma')
const { signToken } = require('../utils/auth')

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

const signup = async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' })

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return res.status(400).json({ message: 'User already exists' })

  const hashed = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: { email, password: hashed, role: 'analyst' },
  })

  const token = signToken(user)
  res.cookie('token', token, cookieOptions)
  res.json({ user: { id: user.id, email: user.email, role: user.role } })
}

const signin = async (req, res) => {
  const { email, password } = req.body
  const user = await prisma.user.findUnique({ where: { email } })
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
