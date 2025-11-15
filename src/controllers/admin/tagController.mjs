import * as logger from '../../utils/logger.mjs'
import { addTag, getAllTags, getNextId, validateTag, getTagById, updateTag, deleteTag } from '../../models/tags.mjs'
import { HTTP_STATUS } from '../../config/http.mjs'

// GET /admin/tags
export const getTags = (req, res) => {
	try {
		logger.log('Відображення списку тегів')

		const tags = getAllTags()

		res.render('layouts/layout_admin', {
			title: 'Список тегів | Admin Panel',
			body: '../admin/tags/index',
			tags
		})
	} catch (error) {
		logger.error('Помилка при відображенні списку тегів (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Отримання одного тега за ID
export const getTag = (req, res) => {
	try {
		const { id } = req.params
		const tag = getTagById(id)

		if (!tag) {
			logger.log(`Тег з ID ${id} не знайдений`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Отримання тега з ID ${id}`)
		res.render('layouts/layout_admin', {
			title: `${tag.title} | Admin Panel`,
			body: '../admin/tags/tag-detail',
			tag
		})
	} catch (error) {
		logger.error('Помилка при отриманні тега:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ GET /admin/tags/new — форма для створення нового тега
export const getNewTagForm = (req, res) => {
	try {
		logger.log('Відображення форми нового тега')

		res.render('layouts/layout_admin', {
			title: 'Новий тег | Admin Panel',
			body: '../admin/tags/new',
			tag: { id: getNextId() },
			isEdit: false
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми нового тега:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Відображення форми редагування тега
export const getEditTagForm = (req, res) => {
	try {
		const { id } = req.params
		const tag = getTagById(id)

		if (!tag) {
			logger.log(`Тег з ID ${id} не знайдений для редагування`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Відображення форми редагування тега з ID ${id}`)

		res.render('layouts/layout_admin', {
			title: `${tag.title} | Admin Panel`,
			body: '../admin/tags/edit',
			tag,
			isEdit: true
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми редагування:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ POST /admin/tags — створення нового тега
export const createTag = (req, res) => {
	try {
		logger.log('Створення нового тега')

		const { title } = req.body

		// 🧩 Підготовка структури тега
		const tag = {
			id: getNextId(),
			title: String(title || '').trim()
		}

		// ✅ Валідація
		if (!validateTag(tag)) {
			logger.log('Невірні дані тега', tag)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Новий тег | Admin Panel',
				body: '../admin/tags/new',
				tag,
				isEdit: false,
				error: 'Невірні дані тега: перевірте всі поля.'
			})
		}

		// ✅ Додавання нового тега
		const created = addTag(tag)
		logger.log('Тег успішно створений', created)

		res.status(HTTP_STATUS.CREATED).redirect('/admin/tags')
	} catch (error) {
		logger.error('Помилка при створенні тега (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ PUT /admin/tags/:id — оновлення тега
export const updateTagHandler = (req, res) => {
	try {
		const { id } = req.params
		const { title } = req.body

		logger.log(`Оновлення тега з ID ${id}`)

		const updatedData = {
			title: String(title || '').trim()
		}

		// 🧩 Валідація
		const tempTag = { id: Number(id), ...updatedData }
		if (!validateTag(tempTag)) {
			const tag = getTagById(id)
			logger.log('Невірні дані для оновлення тега', updatedData)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Редагування тега | Admin Panel',
				body: '../admin/tags/new',
				tag: { ...tag, ...updatedData },
				isEdit: true,
				error: 'Невірні дані тега: перевірте всі поля.'
			})
		}

		// ✅ Оновлення тега
		const updatedTag = updateTag(id, updatedData)

		if (!updatedTag) {
			logger.log(`Тега з ID ${id} не знайдено для оновлення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Тег успішно оновлено', updatedTag)
		res.redirect('/admin/tags')
	} catch (error) {
		logger.error('Помилка при оновленні тега (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// DELETE /admin/tags/:id — видалення тега
export const deleteTagHandler = (req, res) => {
	try {
		const { id } = req.params
		logger.log(`Видалення тега з ID ${id}`)

		const deletedTag = deleteTag(id)

		if (!deletedTag) {
			logger.log(`Тег з ID ${id} не знайдено для видалення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Тег успішно видалено', deletedTag)
		res.redirect('/admin/tags')
	} catch (error) {
		logger.error('Помилка при видаленні тега (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

