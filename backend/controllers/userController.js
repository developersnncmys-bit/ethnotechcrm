import User, { ROLES } from '../models/User.js'

// GET /api/users — admin only (route-level)
export const list = async (_req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 })
    res.json(users.map(u => u.toJSON()))
  } catch (e) { next(e) }
}

// GET /api/users/:id
export const get = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json(user.toJSON())
  } catch (e) { next(e) }
}

// POST /api/users  { name, email, password, role, phone? }
export const create = async (req, res, next) => {
  try {
    const { name, email, password, role, phone, status } = req.body
    if (!name || !email || !password) return res.status(400).json({ error: 'name, email and password are required' })
    if (String(password).length < 6)  return res.status(400).json({ error: 'Password must be at least 6 characters' })
    if (role && !ROLES.includes(role)) return res.status(400).json({ error: `Role must be one of ${ROLES.join(', ')}` })

    const existing = await User.findOne({ email: String(email).toLowerCase().trim() })
    if (existing) return res.status(409).json({ error: 'A user with this email already exists' })

    const user = new User({
      name,
      email: String(email).toLowerCase().trim(),
      phone,
      role: role || 'Sales',
      status: status || 'Active'
    })
    await user.setPassword(password)
    await user.save()
    res.status(201).json(user.toJSON())
  } catch (e) { next(e) }
}

// PUT /api/users/:id  — update name/role/status/phone, optionally reset password
export const update = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ error: 'User not found' })

    const { name, role, status, phone, password } = req.body
    if (name)   user.name   = name
    if (phone !== undefined) user.phone = phone
    if (role) {
      if (!ROLES.includes(role)) return res.status(400).json({ error: 'Invalid role' })
      user.role = role
    }
    if (status && ['Active', 'Disabled'].includes(status)) user.status = status
    if (password) {
      if (String(password).length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' })
      await user.setPassword(password)
    }
    await user.save()
    res.json(user.toJSON())
  } catch (e) { next(e) }
}

// DELETE /api/users/:id
export const remove = async (req, res, next) => {
  try {
    if (req.user && req.user._id === req.params.id) {
      return res.status(400).json({ error: "You can't delete your own account" })
    }
    const doc = await User.findByIdAndDelete(req.params.id)
    if (!doc) return res.status(404).json({ error: 'Not found' })
    res.json({ ok: true, id: req.params.id })
  } catch (e) { next(e) }
}

export default { list, get, create, update, remove }
