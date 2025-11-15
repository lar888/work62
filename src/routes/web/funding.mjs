import { getFunding } from '../../controllers/fundingController.mjs'
import { Router } from "express"

export const router = Router()

// Сторінка джерел фінансування
router.route('/').get(getFunding)

export default router