import { renderPosts } from '../../controllers/postController.mjs'
import { Router } from "express"

export const router = Router()

// Сторінка постів
router.route('/')
	.get(renderPosts)

export default router