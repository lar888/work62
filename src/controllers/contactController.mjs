import * as logger from '../utils/logger.mjs'
import { buildSidebarContext } from '../models/sidebar.mjs'
import { HTTP_STATUS } from '../config/http.mjs'

export const getContact = (req, res) => {
	try {
		logger.log('Відображення сторінки Contact')

		res.render('layouts/layout_with_sidebar', {
			title: 'Contact | MySite',
			body: '../contact',
			isPostsPage: false, // ✅ hide the search field
			...buildSidebarContext(req)
		})
	} catch (error) {
		logger.error('Помилка при відображенні сторінки Contact:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}
