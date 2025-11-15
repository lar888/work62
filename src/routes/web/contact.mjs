import { getContact } from '../../controllers/contactController.mjs'
import { Router } from "express"

export const router = Router()

// Сторінка контактів
router.route('/').get(getContact)

export default router