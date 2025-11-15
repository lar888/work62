import * as logger from '../utils/logger.mjs'
import { buildSidebarContext } from '../models/sidebar.mjs'
import { HTTP_STATUS } from '../config/http.mjs'

export const getFunding = (req, res) => {
	try {
		logger.log('Відображення сторінки Funding')

		res.render('layouts/layout_with_sidebar', {
			title: 'Funding | MySite',
			body: '../funding',
			isPostsPage: false, // ✅ hide the search field
			...buildSidebarContext(req)
		})
	} catch (error) {
		logger.error('Помилка при відображенні сторінки Funding:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}
