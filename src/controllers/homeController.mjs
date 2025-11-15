import { HTTP_STATUS } from '../config/http.mjs'
import { getSelectedPublications } from '../models/posts.mjs'
import * as logger from '../utils/logger.mjs'

// === Головна сторінка ===
export const getHomePage = (req, res) => {
	try {
		logger.log('Відображення головної сторінки')

		const selectedPublications = getSelectedPublications()
		res.render('home', {
			title: 'Home | MySite',
			selectedPublications
		})
	} catch (error) {
		logger.error('Помилка при відображенні головної сторінки:', error)
		res.status(HTTP_STATUS.BAD_REQUEST).send('Внутрішня помилка сервера')
	}
}
