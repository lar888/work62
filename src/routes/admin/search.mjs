import express from 'express'
import { validateSearchQuery } from '../../middleware/admin/searchValidation.mjs'
import { searchPostsController } from '../../controllers/admin/searchController.mjs'

const router = express.Router()

router.get('/', validateSearchQuery, searchPostsController)

export default router
