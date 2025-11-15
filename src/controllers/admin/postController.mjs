import * as logger from '../../utils/logger.mjs'
import {
	addPost,
	getAllPosts,
	getNextId,
	validatePost,
	getPostById,
	updatePost,
	deletePost
} from '../../models/posts.mjs'

import { getAllCategories } from '../../models/categories.mjs'
import { getAllTags } from '../../models/tags.mjs'

import { HTTP_STATUS } from '../../config/http.mjs'

// GET /admin/posts
export const getPosts = (req, res) => {
	try {
		logger.log('Відображення списку публікацій (Admin)')

		const posts = getAllPosts()

		res.render('layouts/layout_admin', {
			title: 'Список статей | Admin Panel',
			body: '../admin/posts/index',
			posts
		})
	} catch (error) {
		logger.error('Помилка при відображенні списку статей (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// GET /admin/posts/:id
export const getPost = (req, res) => {
	try {
		const { id } = req.params
		const post = getPostById(id)

		if (!post) {
			logger.log(`Стаття з ID ${id} не знайдена`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Отримання статті з ID ${id}`)
		res.render('layouts/layout_admin', {
			title: `${post.title} | Admin Panel`,
			body: '../admin/posts/post-detail',
			post
		})
	} catch (error) {
		logger.error('Помилка при отриманні статті:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// GET /admin/posts/new
export const getNewPostForm = (req, res) => {
	try {
		logger.log('Відображення форми нової статті')

		res.render('layouts/layout_admin', {
			title: 'Нова стаття | Admin Panel',
			body: '../admin/posts/new',
			post: { id: getNextId() },
			isEdit: false,
			categories: getAllCategories(),
			tags: getAllTags()
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми нової статті:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// GET /admin/posts/:id/edit
export const getEditPostForm = (req, res) => {
	try {
		const { id } = req.params
		const post = getPostById(id)

		if (!post) {
			logger.log(`Стаття з ID ${id} не знайдена для редагування`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log(`Відображення форми редагування статті з ID ${id}`)

		res.render('layouts/layout_admin', {
			title: `${post.title} | Admin Panel`,
			body: '../admin/posts/edit',
			post,
			isEdit: true,
			categories: getAllCategories(),
			tags: getAllTags()
		})
	} catch (error) {
		logger.error('Помилка при відображенні форми редагування:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// POST /admin/posts — створення нової статті
export const createPost = (req, res) => {
	try {
		logger.log('Створення нової статті')

		const { title, description, category, tags, year, image, selected } = req.body

		const post = {
			id: getNextId(),
			title: String(title || '').trim(),
			description: String(description || '').trim(),
			category: String(category || '').trim(),
			tags: typeof tags === 'string'
				? tags.split(',').map(t => t.trim()).filter(Boolean)
				: Array.isArray(tags) ? tags : [],
			year: Number(year),
			image: String(image || '').trim(),
			selected: selected === 'on' || selected === true
		}

		if (!validatePost(post)) {
			logger.log('Невірні дані статті', post)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Нова стаття | Admin Panel',
				body: '../admin/posts/new',
				post,
				isEdit: false,
				error: 'Невірні дані статті: перевірте всі поля.',
				categories: getAllCategories(),
				tags: getAllTags()
			})
		}

		const created = addPost(post)
		logger.log('Стаття успішно створена', created)

		res.status(HTTP_STATUS.CREATED).redirect('/admin/posts')
	} catch (error) {
		logger.error('Помилка при створенні статті (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// PUT /admin/posts/:id — оновлення
export const updatePostHandler = (req, res) => {
	try {
		const { id } = req.params
		const { title, description, category, tags, year, image, selected } = req.body

		logger.log(`Оновлення статті з ID ${id}`)

		const updatedData = {
			title: String(title || '').trim(),
			description: String(description || '').trim(),
			category: String(category || '').trim(),
			tags: typeof tags === 'string'
				? tags.split(',').map(t => t.trim()).filter(Boolean)
				: Array.isArray(tags) ? tags : [],
			year: Number(year),
			image: String(image || '').trim(),
			selected: selected === 'on' || selected === true
		}

		const tempPost = { id: Number(id), ...updatedData }

		if (!validatePost(tempPost)) {
			const post = getPostById(id)
			logger.log('Невірні дані для оновлення статті', updatedData)
			return res.status(HTTP_STATUS.BAD_REQUEST).render('layouts/layout_admin', {
				title: 'Редагування статті | Admin Panel',
				body: '../admin/posts/new',
				post: { ...post, ...updatedData },
				isEdit: true,
				error: 'Невірні дані статті: перевірте всі поля.',
				categories: getAllCategories(),
				tags: getAllTags()
			})
		}

		const updatedPost = updatePost(id, updatedData)

		if (!updatedPost) {
			logger.log(`Статтю з ID ${id} не знайдено для оновлення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Статтю успішно оновлено', updatedPost)
		res.redirect('/admin/posts')
	} catch (error) {
		logger.error('Помилка при оновленні статті (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}

// DELETE /admin/posts/:id
export const deletePostHandler = (req, res) => {
	try {
		const { id } = req.params
		logger.log(`Видалення статті з ID ${id}`)

		const deletedPost = deletePost(id)

		if (!deletedPost) {
			logger.log(`Статтю з ID ${id} не знайдено для видалення`)
			return res.status(HTTP_STATUS.NOT_FOUND).render('404')
		}

		logger.log('Статтю успішно видалено', deletedPost)
		res.redirect('/admin/posts')
	} catch (error) {
		logger.error('Помилка при видаленні статті (Admin):', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
	}
}
