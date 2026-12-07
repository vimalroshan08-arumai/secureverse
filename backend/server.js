require('dotenv').config()

const express = require('express')
const path = require('path')
const cookieParser = require('cookie-parser')
const asyncHandler = require('./src/middleware/asyncHandler')
const authRoutes = require('./src/routes/authRoutes')
const simulationRoutes = require('./src/routes/simulationRoutes')
const alertRoutes = require('./src/routes/alertRoutes')
const reportRoutes = require('./src/routes/reportRoutes')

const app = express()
const FRONTEND_DIR = path.resolve(__dirname, '../frontend')

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be set to at least 32 characters.')
}

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL must be set.')
}

app.use(cookieParser())
app.use(express.json({ limit: '10kb' }))
app.use(express.static(FRONTEND_DIR))

app.use('/api/auth', authRoutes)
app.use('/api/simulations', simulationRoutes)
app.use('/api/alerts', alertRoutes)
app.use('/api/reports', reportRoutes)

app.get('/auth/*', (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'signin.html'))
})

app.use('/api', (_req, res) => {
  res.status(404).json({ message: 'API route not found' })
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.status || 500).json({
    message: err.status === 400 ? 'Invalid request body' : 'Internal server error',
  })
})

const PORT = process.env.PORT || 5000
const HOST = process.env.HOST || '127.0.0.1'
const server = app.listen(PORT, HOST, () => console.log(`SecureVerse running at http://localhost:${PORT}`))

const shutdown = async () => {
  server.close(async () => {
    await require('./src/utils/prisma').$disconnect()
    process.exit(0)
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
