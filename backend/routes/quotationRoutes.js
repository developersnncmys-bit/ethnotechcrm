import { Router } from 'express'
import ctrl from '../controllers/quotationController.js'
import { crudRoutes } from '../utils/crud.js'

export default crudRoutes(Router(), ctrl)
