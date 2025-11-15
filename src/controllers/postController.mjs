import { HTTP_STATUS } from '../config/http.mjs'
import {
	getAllPosts,
	getPostById,
	addPost,
	replacePost,
	patchPost,
	deletePost,
	getFilteredPosts
} from '../models/posts.mjs'
import { buildSidebarContext } from '../models/sidebar.mjs'
import * as logger from '../utils/logger.mjs'

// ============================
// 📘 JSON API ENDPOINTS
// ============================

// GET /api/posts — all posts
export const getPostsAPI = (req, res) => {
	try {
		logger.log('API: Отримання списку постів')
		const list = getAllPosts()

		res.status(HTTP_STATUS.OK).json({
			success: true,
			data: list,
			count: list.length
		})
	} catch (error) {
		logger.error('API: Помилка при отриманні списку постів:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
			success: false,
			error: 'Внутрішня помилка сервера'
		})
	}
}

// GET /api/posts/:id — single post
export const getPostAPI = (req, res) => {
	try {
		const { id } = req.params
		const post = getPostById(id)

		if (!post) {
			logger.log(`API: Пост з ID ${id} не знайдено`)
			return res.status(HTTP_STATUS.NOT_FOUND).json({
				success: false,
				error: 'Пост не знайдено'
			})
		}

		res.status(HTTP_STATUS.OK).json({
			success: true,
			data: post
		})
	} catch (error) {
		logger.error('API: Помилка при отриманні посту:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
			success: false,
			error: 'Внутрішня помилка сервера'
		})
	}
}

// POST /api/posts — create new
export const createPostAPI = (req, res) => {
	try {
		logger.log('API: Створення нового посту')

		const newPost = addPost(req.validatedPost)

		res.status(HTTP_STATUS.CREATED).json({
			success: true,
			data: newPost,
			message: 'Пост успішно створено'
		})
	} catch (error) {
		logger.error('API: Помилка при створенні посту:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
			success: false,
			error: error.message || 'Внутрішня помилка сервера'
		})
	}
}

// PATCH /api/posts/:id — partial update
export const updatePostAPI = (req, res) => {
	try {
		const { id } = req.params
		const updatedPost = patchPost(id, req.validatedPostUpdates)

		if (!updatedPost) {
			return res.status(HTTP_STATUS.NOT_FOUND).json({
				success: false,
				error: 'Пост не знайдено'
			})
		}

		res.status(HTTP_STATUS.OK).json({
			success: true,
			data: updatedPost,
			message: 'Пост успішно оновлено'
		})
	} catch (error) {
		logger.error('API: Помилка при оновленні посту:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
			success: false,
			error: 'Внутрішня помилка сервера'
		})
	}
}

// DELETE /api/posts/:id — delete post
export const deletePostAPI = (req, res) => {
	try {
		const { id } = req.params
		const deletedPost = deletePost(id)

		if (!deletedPost) {
			return res.status(HTTP_STATUS.NOT_FOUND).json({
				success: false,
				error: 'Пост не знайдено'
			})
		}

		res.status(HTTP_STATUS.OK).json({
			success: true,
			data: deletedPost,
			message: 'Пост успішно видалено'
		})
	} catch (error) {
		logger.error('API: Помилка при видаленні посту:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
			success: false,
			error: 'Внутрішня помилка сервера'
		})
	}
}

// PUT /api/posts/:id — full replace
export const replacePostAPI = (req, res) => {
	try {
		const { id } = req.params
		const replacedPost = replacePost(id, req.validatedPost)

		if (!replacedPost) {
			return res.status(HTTP_STATUS.NOT_FOUND).json({
				success: false,
				error: 'Пост не знайдено'
			})
		}

		res.status(HTTP_STATUS.OK).json({
			success: true,
			data: replacedPost,
			message: 'Пост успішно оновлено'
		})
	} catch (error) {
		logger.error('API: Помилка при повному оновленні посту:', error)
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
			success: false,
			error: error.message || 'Внутрішня помилка сервера'
		})
	}
}

// ============================
// 🌐 WEB HTML ENDPOINTS
// ============================

export const renderPosts = (req, res) => {
	try {
		logger.log('WEB: Відображення сторінки публікацій')

		const filteredPosts = getFilteredPosts(req.query)

		// AJAX partial rendering
		if (req.xhr || req.headers['x-requested-with'] === 'XMLHttpRequest') {
			return res.render('posts', { posts: filteredPosts, layout: false })
		}

		// Full page render
		res.render('layouts/layout_with_sidebar', {
			title: 'Publications | MySite',
			posts: filteredPosts,
			body: '../posts',
			isPostsPage: true,
			...buildSidebarContext(req),
		})
	} catch (error) {
		logger.error(`⚠️ Error rendering posts page: ${error.message}`)
		res
			.status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
			.render('error', { title: 'Error', message: 'Failed to load posts.' })
	}
}
