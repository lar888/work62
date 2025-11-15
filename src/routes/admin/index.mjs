import { Router } from 'express'
import homeRouter from './home.mjs'
import postsRouter from './posts.mjs'
import usersRouter from './users.mjs'
import researchRouter from './research.mjs'
import newswRouter from './news.mjs'
import searchRouter from './search.mjs'
import categoriesRouter from './categories.mjs'
import tagsRouter from './tags.mjs'

import { HTTP_STATUS } from '../../config/http.mjs'

const admin = Router()

// Admin routes
admin.use('/', homeRouter)
admin.use('/posts', postsRouter)
admin.use('/users', usersRouter)
admin.use('/research', researchRouter)
admin.use('/news', newswRouter)
admin.use('/search', searchRouter)
admin.use('/categories', categoriesRouter)
admin.use('/tags', tagsRouter)

// Middleware для 404 у API (JSON відповідь)
admin.use((req, res) => {
	res.status(HTTP_STATUS.NOT_FOUND).json({
		success: false,
		error: 'API endpoint not found',
		path: req.originalUrl
	})
})

export default admin
