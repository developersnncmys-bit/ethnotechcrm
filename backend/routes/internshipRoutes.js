import { Router } from 'express'
import ctrl from '../controllers/internshipController.js'
import { crudRoutes } from '../utils/crud.js'

export default crudRoutes(Router(), ctrl)
