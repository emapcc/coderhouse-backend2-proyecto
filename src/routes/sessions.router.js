import { Router } from 'express'
import { register, login, getCurrent } from '../controllers/sessions.controller.js'

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.get('/current', getCurrent)

export default router
