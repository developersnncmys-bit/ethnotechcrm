import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

import { connectDB } from './config/db.js'

import authRoutes        from './routes/authRoutes.js'
import userRoutes        from './routes/userRoutes.js'
import leadRoutes        from './routes/leadRoutes.js'
import enquiryRoutes     from './routes/enquiryRoutes.js'
import quotationRoutes   from './routes/quotationRoutes.js'
import studentRoutes     from './routes/studentRoutes.js'
import placementRoutes   from './routes/placementRoutes.js'
import internshipRoutes  from './routes/internshipRoutes.js'
import institutionRoutes from './routes/institutionRoutes.js'
import partnerRoutes     from './routes/partnerRoutes.js'
import assessmentRoutes  from './routes/assessmentRoutes.js'
import programRoutes     from './routes/programRoutes.js'

const app = express()

const corsOrigins = (process.env.CORS_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean)
app.use(cors({ origin: corsOrigins.length ? corsOrigins : true, credentials: true }))
app.use(express.json({ limit: '2mb' }))
app.use(morgan('dev'))

app.get('/api/health', (_req, res) =>
  res.json({ ok: true, service: 'ethnotech-crm-backend', time: new Date().toISOString() })
)

app.use('/api/auth',         authRoutes)
app.use('/api/users',        userRoutes)
app.use('/api/leads',        leadRoutes)
app.use('/api/enquiries',    enquiryRoutes)
app.use('/api/quotations',   quotationRoutes)
app.use('/api/students',     studentRoutes)
app.use('/api/placements',   placementRoutes)
app.use('/api/internships',  internshipRoutes)
app.use('/api/institutions', institutionRoutes)
app.use('/api/partners',     partnerRoutes)
app.use('/api/assessments',  assessmentRoutes)
app.use('/api/programs',     programRoutes)

// 404
app.use((req, res) => res.status(404).json({ error: 'Route not found', path: req.originalUrl }))

// Centralized error handler
app.use((err, _req, res, _next) => {
  console.error('API error:', err)
  if (err?.name === 'ValidationError') {
    return res.status(400).json({ error: 'Validation failed', details: err.errors })
  }
  if (err?.code === 11000) {
    return res.status(409).json({ error: 'Duplicate key', details: err.keyValue })
  }
  res.status(500).json({ error: err.message || 'Internal server error' })
})

const PORT = process.env.PORT || 5000

connectDB(process.env.MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`✓ API listening on http://localhost:${PORT}`))
  })
  .catch(err => {
    console.error('✗ Failed to start server:', err.message)
    process.exit(1)
  })
