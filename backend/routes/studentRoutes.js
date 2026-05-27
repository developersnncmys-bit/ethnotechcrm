import { Router } from 'express'
import ctrl from '../controllers/studentController.js'
import { crudRoutes } from '../utils/crud.js'

export default crudRoutes(Router(), ctrl)
