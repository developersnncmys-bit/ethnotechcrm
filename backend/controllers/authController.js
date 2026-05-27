import User from '../models/User.js'
import { signToken } from '../middleware/auth.js'

// POST /api/auth/login  { email, password }
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' })

    const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select('+passwordHash')
    if (!user)                       return res.status(401).json({ error: 'Invalid email or password' })
    if (user.status === 'Disabled')  return res.status(403).json({ error: 'Account is disabled' })

    const ok = await user.checkPassword(password)
    if (!ok) return res.status(401).json({ error: 'Invalid email or password' })

    user.lastLoginAt = new Date()
    await user.save()

    const token = signToken(user)
    res.json({ token, user: user.toJSON() })
  } catch (e) { next(e) }
}

// GET /api/auth/me — returns the currently authenticated user
export const me = (req, res) => res.json(req.user.toJSON())

// PUT /api/auth/password  { currentPassword, newPassword }
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body
    if (!currentPassword || !newPassword) return res.status(400).json({ error: 'Both passwords required' })
    if (String(newPassword).length < 6)   return res.status(400).json({ error: 'New password must be at least 6 characters' })

    const user = await User.findById(req.user._id).select('+passwordHash')
    const ok = await user.checkPassword(currentPassword)
    if (!ok) return res.status(401).json({ error: 'Current password is incorrect' })

    await user.setPassword(newPassword)
    await user.save()
    res.json({ ok: true })
  } catch (e) { next(e) }
}

// PUT /api/auth/profile  { name, phone }
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone } = req.body
    const user = await User.findById(req.user._id)
    if (name)   user.name = name
    if (phone !== undefined) user.phone = phone
    await user.save()
    res.json(user.toJSON())
  } catch (e) { next(e) }
}

// PUT /api/auth/preferences  { preferences: {...} }
export const updatePreferences = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
    user.preferences = { ...user.preferences?.toObject?.(), ...req.body }
    await user.save()
    res.json(user.toJSON())
  } catch (e) { next(e) }
}
