import { getResearch } from '../../controllers/researchController.mjs'
import { Router } from "express"

export const router = Router()

// Сторінка досліджень
router.route('/').get(getResearch)

export default router