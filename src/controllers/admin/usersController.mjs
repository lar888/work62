import * as logger from '../../utils/logger.mjs'
import { addUser, getAllUsers, getNextId, validateUser, getUserById, updateUser, deleteUser } from '../../models/users.mjs'
import { HTTP_STATUS } from '../../config/http.mjs'

// GET /admin/users
export const getUsers = (req, res) => {
	try {
		logger.log('Відображення списку учасників команди')

		const users = getAllUsers()

		res.render('layouts/layout_admin', {
			title: 'Список учасників команди | Admin Panel',
			body: '../admin/users/index',
			users
		})
	} catch (error) {
		logger.error('Помилка при відображенні списку учасників команди (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Отримання одного учасника команди за ID
export const getUser = (req, res) => {
	try {
		const { id } = req.params
		const user = getUserById(id)

		if (!user) {
			logger.log(`Учасник команди з ID ${id} не знайдений`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Отримання учасника команди з ID ${id}`)
		res.render('layouts/layout_admin', {
			title: `${user.member} | Admin Panel`,
			body: '../admin/users/user-detail',
			user
		})
	} catch (error) {
		logger.error('Помилка при отриманні учасника команди:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ GET /admin/users/new — форма для створення нового учасника команди
export const getNewUserForm = (req, res) => {
	try {
		logger.log('Відображення форми нового учасника команди')

		res.render('layouts/layout_admin', {
			title: 'Новий учасник команди | Admin Panel',
			body: '../admin/users/new',
			user: { id: getNextId() },
			isEdit: false
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми нового учасника команди:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// Відображення форми редагування учасника команди
export const getEditUserForm = (req, res) => {
	try {
		const { id } = req.params
		const user = getUserById(id)

		if (!user) {
			logger.log(`Учасник команди з ID ${id} не знайдений для редагування`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Відображення форми редагування учасника команди з ID ${id}`)

		res.render('layouts/layout_admin', {
			title: `${user.member} | Admin Panel`,
			body: '../admin/users/edit',
			user,
			isEdit: true
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми редагування:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ POST /admin/users — створення нового учасника команди
export const createUser = (req, res) => {
	try {
		logger.log('Створення нового учасника команди')

		const { member, description, image } = req.body

		// 🧩 Підготовка структури учасника команди
		const user = {
			id: getNextId(),
			member: String(member || '').trim(),
			description: String(description || '').trim(),
			image: String(image || '').trim(),
		}

		// ✅ Валідація
		if (!validateUser(user)) {
			logger.log('Невірні дані учасника команди', user)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Новий учасник команди | Admin Panel',
				body: '../admin/users/new',
				user,
				isEdit: false,
				error: 'Невірні дані учасника команди: перевірте всі поля.'
			})
		}

		// ✅ Додавання нового учасника команди
		const created = addUser(user)
		logger.log('Учасник команди успішно створений', created)

		res.status(HTTP_STATUS.CREATED).redirect('/admin/users')
	} catch (error) {
		logger.error('Помилка при створенні учасника команди (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// ✅ PUT /admin/users/:id — оновлення учасника команди
export const updateUserHandler = (req, res) => {
	try {
		const { id } = req.params
		const { member, description, image } = req.body

		logger.log(`Оновлення учасника команди з ID ${id}`)

		const updatedData = {
			member: String(member || '').trim(),
			description: String(description || '').trim(),
			image: String(image || '').trim(),
		}

		// 🧩 Валідація
		const tempUser = { id: Number(id), ...updatedData }
		if (!validateUser(tempUser)) {
			const user = getUserById(id)
			logger.log('Невірні дані для оновлення учасника команди', updatedData)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Редагування учасника команди | Admin Panel',
				body: '../admin/users/new',
				user: { ...user, ...updatedData },
				isEdit: true,
				error: 'Невірні дані учасника команди: перевірте всі поля.'
			})
		}

		// ✅ Оновлення учасника команди
		const updatedUser = updateUser(id, updatedData)

		if (!updatedUser) {
			logger.log(`Учасника команди з ID ${id} не знайдено для оновлення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Учасника команди успішно оновлено', updatedUser)
		res.redirect('/admin/users')
	} catch (error) {
		logger.error('Помилка при оновленні учасника команди (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// DELETE /admin/users/:id — видалення учасника команди
export const deleteUserHandler = (req, res) => {
	try {
		const { id } = req.params
		logger.log(`Видалення учасника команди з ID ${id}`)

		const deletedUser = deleteUser(id)

		if (!deletedUser) {
			logger.log(`Учасника команди з ID ${id} не знайдено для видалення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Учасника команди успішно видалено', deletedUser)
		res.redirect('/admin/users')
	} catch (error) {
		logger.error('Помилка при видаленні учасника команди (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

