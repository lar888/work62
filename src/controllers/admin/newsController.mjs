import * as logger from '../../utils/logger.mjs'
import { addNews, getAllNews, getNextId, validateNews, getNewsById, updateNews, deleteNews } from '../../models/news.mjs'
import { HTTP_STATUS } from '../../config/http.mjs'

// GET /admin/news
export const getNews = (req, res) => {
	try {
		logger.log('Відображення списку новин')

		const news = getAllNews()

		res.render('layouts/layout_admin', {
			title: 'Список новин | Admin Panel',
			body: '../admin/news/index',
			news
		})
	} catch (error) {
		logger.error('Помилка при відображенні списку новин (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Отримання однієї новини за ID
export const getOneNews = (req, res) => {
	try {
		const { id } = req.params
		const news = getNewsById(id)

		if (!news) {
			logger.log(`Новина з ID ${id} не знайдена`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Отримання новини з ID ${id}`)
		res.render('layouts/layout_admin', {
			title: 'Новина | Admin Panel',
			body: '../admin/news/news-detail',
			news
		})
	} catch (error) {
		logger.error('Помилка при отриманні новини:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ GET /admin/news/new — форма для створення ново] новини
export const getNewNewsForm = (req, res) => {
	try {
		logger.log('Відображення форми нової новини')

		res.render('layouts/layout_admin', {
			title: 'Нова новина | Admin Panel',
			body: '../admin/news/new',
			news: { id: getNextId() },
			isEdit: false
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми нової новини:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Відображення форми редагування новини
export const getEditNewsForm = (req, res) => {
	try {
		const { id } = req.params
		const news = getNewsById(id)

		if (!news) {
			logger.log(`Новина з ID ${id} не знайдена для редагування`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Відображення форми редагування новини з ID ${id}`)

		res.render('layouts/layout_admin', {
			title: 'Новина | Admin Panel',
			body: '../admin/news/edit',
			news,
			isEdit: true
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми редагування:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ POST /admin/news — створення нової новини
export const createNews = (req, res) => {
	try {
		logger.log('Створення нової новини')

		const { date, description, image } = req.body

		// 🧩 Підготовка структури новини
		const news = {
			id: getNextId(),
			date: String(date || '').trim(),
			description: String(description || '').trim(),
			image: String(image || '').trim(),
		}

		// ✅ Валідація
		if (!validateNews(news)) {
			logger.log('Невірні дані новини', news)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Нова новина | Admin Panel',
				body: '../admin/news/new',
				news,
				isEdit: false,
				error: 'Невірні дані новини: перевірте всі поля.'
			})
		}

		// ✅ Додавання нової новини
		const created = addNews(news)
		logger.log('Новина успішно створена', created)

		res.status(HTTP_STATUS.CREATED).redirect('/admin/news')
	} catch (error) {
		logger.error('Помилка при створенні новини (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ PUT /admin/news/:id — оновлення новини
export const updateNewsHandler = (req, res) => {
	try {
		const { id } = req.params
		const { date, description, image } = req.body

		logger.log(`Оновлення новини з ID ${id}`)

		const updatedData = {
			date: String(date || '').trim(),
			description: String(description || '').trim(),
			image: String(image || '').trim(),
		}

		// 🧩 Валідація
		const tempNews = { id: Number(id), ...updatedData }
		if (!validateNews(tempNews)) {
			const news = getNewsById(id)
			logger.log('Невірні дані для оновлення новини', updatedData)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Редагування новини | Admin Panel',
				body: '../admin/news/new',
				news: { ...news, ...updatedData },
				isEdit: true,
				error: 'Невірні дані новини: перевірте всі поля.'
			})
		}

		// ✅ Оновлення новини
		const updatedNews = updateNews(id, updatedData)

		if (!updatedNews) {
			logger.log(`Новина з ID ${id} не знайдена для оновлення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Новина успішно оновлена', updatedNews)
		res.redirect('/admin/news')
	} catch (error) {
		logger.error('Помилка при оновленні новини (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// DELETE /admin/news/:id — видалення новини
export const deleteNewsHandler = (req, res) => {
	try {
		const { id } = req.params
		logger.log(`Видалення новини з ID ${id}`)

		const deletedNews = deleteNews(id)

		if (!deletedNews) {
			logger.log(`Новина з ID ${id} не знайдена для видалення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Новина успішно видалена', deletedNews)
		res.redirect('/admin/news')
	} catch (error) {
		logger.error('Помилка при видаленні новини (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

