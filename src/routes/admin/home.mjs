import { Router } from "express"
import { getHome } from '../../controllers/admin/homeController.mjs'

export const router = Router()

// GET /admin
router.route('/').get(getHome)

export default router
