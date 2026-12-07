const express = require('express')
const cors = require('cors')
const path = require('path')
const cookieParser = require('cookie-parser')
const authRoutes = require('./src/routes/authRoutes')
const simulationRoutes = require('./src/routes/simulationRoutes')
const alertRoutes = require('./src/routes/alertRoutes')
const reportRoutes = require('./src/routes/reportRoutes')
require('dotenv').config()

const app = express()
const FRONTEND_DIR = path.resolve(__dirname, '../frontend')

app.use(cors({ origin: true, credentials: true }))
app.use(cookieParser())
app.use(express.json())
app.use(express.static(FRONTEND_DIR))

app.use('/api/auth', authRoutes)
app.use('/api/simulations', simulationRoutes)
app.use('/api/alerts', alertRoutes)
app.use('/api/reports', reportRoutes)

app.get('/auth/*', (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'signin.html'))
})

app.get('*', (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'))
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`))
