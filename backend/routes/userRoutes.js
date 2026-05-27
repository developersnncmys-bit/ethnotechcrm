import { Router } from 'express'
import ctrl from '../controllers/userController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'

const router = Router()

// Every users endpoint requires login + Admin role
router.use(requireAuth, requireRole('Admin'))

router.route('/').get(ctrl.list).post(ctrl.create)
router.route('/:id').get(ctrl.get).put(ctrl.update).delete(ctrl.remove)

export default router
