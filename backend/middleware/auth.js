import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const getSecret = () => {
  const s = process.env.JWT_SECRET
  if (!s) throw new Error('JWT_SECRET is not set')
  return s
}

export const signToken = (user) =>
  jwt.sign(
    { sub: user._id, role: user.role, name: user.name, email: user.email },
    getSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )

// Auth gate — extracts Bearer token, verifies, loads user, attaches req.user.
export const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null
    if (!token) return res.status(401).json({ error: 'Missing auth token' })

    let payload
    try { payload = jwt.verify(token, getSecret()) }
    catch { return res.status(401).json({ error: 'Invalid or expired token' }) }

    const user = await User.findById(payload.sub)
    if (!user)                       return res.status(401).json({ error: 'User no longer exists' })
    if (user.status === 'Disabled')  return res.status(403).json({ error: 'Account is disabled' })

    req.user = user
    next()
  } catch (e) { next(e) }
}

// Role gate — usage: requireRole('Admin'), requireRole('Admin', 'Manager').
export const requireRole = (...roles) => (req, res, next) => {
  if (!req.user)                   return res.status(401).json({ error: 'Auth required' })
  if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Insufficient permissions' })
  next()
}
