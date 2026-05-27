import { Router } from 'express'
import { login, me, changePassword, updateProfile, updatePreferences } from '../controllers/authController.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

router.post('/login',                login)
router.get ('/me',          requireAuth, me)
router.put ('/profile',     requireAuth, updateProfile)
router.put ('/password',    requireAuth, changePassword)
router.put ('/preferences', requireAuth, updatePreferences)

export default router
