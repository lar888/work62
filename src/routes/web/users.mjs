import { getUsers } from '../../controllers/usersController.mjs'
import { Router } from "express"

export const router = Router()

// Сторінка учасників команди
router.route('/').get(getUsers)

export default router