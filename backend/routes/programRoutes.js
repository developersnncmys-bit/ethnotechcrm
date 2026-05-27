import { Router } from 'express'
import ctrl from '../controllers/programController.js'
import { crudRoutes } from '../utils/crud.js'

export default crudRoutes(Router(), ctrl)
