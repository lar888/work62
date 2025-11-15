import { getNews } from '../../controllers/newsController.mjs'
import { Router } from "express"

export const router = Router()

// Сторінка новин
router.route('/').get(getNews)

export default router