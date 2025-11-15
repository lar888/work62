import * as logger from '../../utils/logger.mjs'
import { addCategory, getAllCategories, getNextId, validateCategory, getCategoryById, updateCategory, deleteCategory } from '../../models/categories.mjs'

import { HTTP_STATUS } from '../../config/http.mjs'

// GET /admin/categories
export const getCategories = (req, res) => {
	try {
		logger.log('Відображення списку категорій')

		const categories = getAllCategories()

		res.render('layouts/layout_admin', {
			title: 'Список категорій | Admin Panel',
			body: '../admin/categories/index',
			categories
		})
	} catch (error) {
		logger.error('Помилка при відображенні списку категорій (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Отримання однієї категорії за ID
export const getCategory = (req, res) => {
	try {
		const { id } = req.params
		const category = getCategoryById(id)

		if (!category) {
			logger.log(`Категорія з ID ${id} не знайдена`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Отримання категорії з ID ${id}`)
		res.render('layouts/layout_admin', {
			title: `${category.title} | Admin Panel`,
			body: '../admin/categories/category-detail',
			category
		})
	} catch (error) {
		logger.error('Помилка при отриманні категорії:', error)
		res.status(500).send('Внутрішня помилка сервера')
	}
}

// ✅ GET /admin/categories/new — форма для створення нової категорії
export const getNewCategoryForm = (req, res) => {
	try {
		logger.log('Відображення форми нової категорії')

		res.render('layouts/layout_admin', {
			title: 'Нова категорія | Admin Panel',
			body: '../admin/categories/new',
			category: { id: getNextId() },
			isEdit: false
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми нової категорії:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Відображення форми редагування категорії
export const getEditCategoryForm = (req, res) => {
	try {
		const { id } = req.params
		const category = getCategoryById(id)

		if (!category) {
			logger.log(`Категорія з ID ${id} не знайдена для редагування`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Відображення форми редагування категорії з ID ${id}`)

		res.render('layouts/layout_admin', {
			title: `${category.title} | Admin Panel`,
			body: '../admin/categories/edit',
			category,
			isEdit: true
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми редагування:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ POST /admin/categories — створення нової категорії
export const createCategory = (req, res) => {
	try {
		logger.log('Створення нової категорії')

		const { title } = req.body

		// 🧩 Підготовка структури категорії
		const category = {
			id: getNextId(),
			title: String(title || '').trim()
		}

		// ✅ Валідація
		if (!validateCategory(category)) {
			logger.log('Невірні дані категорії', category)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Нова категорія | Admin Panel',
				body: '../admin/categories/new',
				category,
				isEdit: false,
				error: 'Невірні дані категорії: перевірте всі поля.'
			})
		}

		// ✅ Додавання нової категорії
		const created = addCategory(category)
		logger.log('Категорія успішно створена', created)

		res.status(HTTP_STATUS.CREATED).redirect('/admin/categories')
	} catch (error) {
		logger.error('Помилка при створенні категорії (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ PUT /admin/categories/:id — оновлення категорії
export const updateCategoryHandler = (req, res) => {
	try {
		const { id } = req.params
		const { title } = req.body

		logger.log(`Оновлення категорії з ID ${id}`)

		const updatedData = {
			title: String(title || '').trim()
		}

		// 🧩 Валідація
		const tempCategory = { id: Number(id), ...updatedData }
		if (!validateCategory(tempCategory)) {
			const category = getCategoryById(id)
			logger.log('Невірні дані для оновлення категорії', updatedData)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Редагування категорії | Admin Panel',
				body: '../admin/categories/new',
				category: { ...category, ...updatedData },
				isEdit: true,
				error: 'Невірні дані категорії: перевірте всі поля.'
			})
		}

		// ✅ Оновлення категорії
		const updatedCategory = updateCategory(id, updatedData)

		if (!updatedCategory) {
			logger.log(`Категорії з ID ${id} не знайдено для оновлення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Категорію успішно оновлено', updatedCategory)
		res.redirect('/admin/categories')
	} catch (error) {
		logger.error('Помилка при оновленні категорії (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// DELETE /admin/categories/:id — видалення категорії
export const deleteCategoryHandler = (req, res) => {
	try {
		const { id } = req.params
		logger.log(`Видалення категорії з ID ${id}`)

		const deletedCategory = deleteCategory(id)

		if (!deletedCategory) {
			logger.log(`Категорію з ID ${id} не знайдено для видалення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Категорію успішно видалено', deletedCategory)
		res.redirect('/admin/categories')
	} catch (error) {
		logger.error('Помилка при видаленні категорії (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

