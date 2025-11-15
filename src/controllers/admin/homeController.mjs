import * as logger from '../../utils/logger.mjs'

import { posts } from '../../models/posts.mjs'
import { categories } from '../../models/categories.mjs'
import { tags } from '../../models/tags.mjs'
import { users } from '../../models/users.mjs'
import { research } from '../../models/research.mjs'
import { news } from '../../models/news.mjs'

export const getHome = (req, res) => {
	try {
		logger.log('Відображення головної сторінки')

		const countPosts = posts.length
		const countCategories = categories.length
		const countTags = tags.length
		const countUsers = users.length
		const countResearch = research.length
		const countNews = news.length

		res.render('layouts/layout_admin', {
			title: 'Admin Panel | MySite',
			body: '../admin/main/index',   // points to index.ejs
			countPosts,
			countCategories,
			countTags,
			countUsers,
			countResearch,
			countNews
		})
	} catch (error) {
		logger.error('Помилка при відображенні головної сторінки:', error)
		res.status(500).send('Внутрішня помилка сервера')
	}
}
