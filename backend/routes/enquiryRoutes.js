import { Router } from 'express'
import ctrl from '../controllers/enquiryController.js'
import { crudRoutes } from '../utils/crud.js'

const router = Router()

// Custom action — must be declared BEFORE the generic /:id routes so it doesn't
// get captured by /:id.
router.post('/:id/convert', ctrl.convert)

export default crudRoutes(router, ctrl)
