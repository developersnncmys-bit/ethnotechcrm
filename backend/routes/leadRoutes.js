import { Router } from 'express'
import ctrl from '../controllers/leadController.js'
import { crudRoutes } from '../utils/crud.js'

export default crudRoutes(Router(), ctrl)
