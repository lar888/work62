import { getHomePage } from '../../controllers/homeController.mjs'
import { Router } from "express"

export const router = Router()

// Головна сторінка
router.route('/').get(getHomePage)

export default router