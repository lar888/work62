import * as logger from '../../utils/logger.mjs'
import { addResearch, getAllResearch, getNextId, validateResearch, getResearchById, updateResearch, deleteResearch } from '../../models/research.mjs'
import { HTTP_STATUS } from '../../config/http.mjs'

// GET /admin/research
export const getResearch = (req, res) => {
	try {
		logger.log('Відображення списку досліджень')

		const research = getAllResearch()

		res.render('layouts/layout_admin', {
			title: 'Список досліджень | Admin Panel',
			body: '../admin/research/index',
			research
		})
	} catch (error) {
		logger.error('Помилка при відображенні списку досліджень (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Отримання одного дослідження за ID
export const getOneResearch = (req, res) => {
	try {
		const { id } = req.params
		const research = getResearchById(id)

		if (!research) {
			logger.log(`Дослідження з ID ${id} не знайдене`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Отримання дослідження з ID ${id}`)
		res.render('layouts/layout_admin', {
			title: `${research.title} | Admin Panel`,
			body: '../admin/research/research-detail',
			research
		})
	} catch (error) {
		logger.error('Помилка при отриманні дослідження:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ GET /admin/research/new — форма для створення нового дослідження
export const getNewResearchForm = (req, res) => {
	try {
		logger.log('Відображення форми нового дослідження')

		res.render('layouts/layout_admin', {
			title: 'Нове дослідження | Admin Panel',
			body: '../admin/research/new',
			research: { id: getNextId() },
			isEdit: false
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми нового дослідження:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Відображення форми редагування дослідження
export const getEditResearchForm = (req, res) => {
	try {
		const { id } = req.params
		const research = getResearchById(id)

		if (!research) {
			logger.log(`Дослідження з ID ${id} не знайдене для редагування`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Відображення форми редагування дослідження з ID ${id}`)

		res.render('layouts/layout_admin', {
			title: `${research.title} | Admin Panel`,
			body: '../admin/research/edit',
			research,
			isEdit: true
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми редагування:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ POST /admin/research — створення нового дослідження
export const createResearch = (req, res) => {
	try {
		logger.log('Створення нового дослідження')

		const { title, description, image } = req.body

		// 🧩 Підготовка структури дослідження
		const research = {
			id: getNextId(),
			title: String(title || '').trim(),
			description: String(description || '').trim(),
			image: String(image || '').trim(),
		}

		// ✅ Валідація
		if (!validateResearch(research)) {
			logger.log('Невірні дані дослідження', research)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Нове дослідження | Admin Panel',
				body: '../admin/research/new',
				research,
				isEdit: false,
				error: 'Невірні дані дослідження: перевірте всі поля.'
			})
		}

		// ✅ Додавання нового дослідження
		const created = addResearch(research)
		logger.log('Дослідження успішно створене', created)

		res.status(HTTP_STATUS.CREATED).redirect('/admin/research')
	} catch (error) {
		logger.error('Помилка при створенні дослідження (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ PUT /admin/research/:id — оновлення дослідження
export const updateResearchHandler = (req, res) => {
	try {
		const { id } = req.params
		const { title, description, image } = req.body

		logger.log(`Оновлення дослідження з ID ${id}`)

		const updatedData = {
			title: String(title || '').trim(),
			description: String(description || '').trim(),
			image: String(image || '').trim(),
		}

		// 🧩 Валідація
		const tempResearch = { id: Number(id), ...updatedData }
		if (!validateResearch(tempResearch)) {
			const research = getResearchById(id)
			logger.log('Невірні дані для оновлення дослідження', updatedData)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Редагування дослідження | Admin Panel',
				body: '../admin/research/new',
				research: { ...research, ...updatedData },
				isEdit: true,
				error: 'Невірні дані дослідження: перевірте всі поля.'
			})
		}

		// ✅ Оновлення дослідження
		const updatedResearch = updateResearch(id, updatedData)

		if (!updatedResearch) {
			logger.log(`Дослідження з ID ${id} не знайдено для оновлення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Дослідження успішно оновлено', updatedResearch)
		res.redirect('/admin/research')
	} catch (error) {
		logger.error('Помилка при оновленні дослідження (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// DELETE /admin/research/:id — видалення дослідження
export const deleteResearchHandler = (req, res) => {
	try {
		const { id } = req.params
		logger.log(`Видалення дослідження з ID ${id}`)

		const deletedResearch = deleteResearch(id)

		if (!deletedResearch) {
			logger.log(`Дослідження з ID ${id} не знайдено для видалення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Дослідження успішно видалено', deletedResearch)
		res.redirect('/admin/research')
	} catch (error) {
		logger.error('Помилка при видаленні дослідження (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

