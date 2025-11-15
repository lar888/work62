import express from 'express'
import { getNewNewsForm, createNews, getNews, getOneNews, getEditNewsForm, updateNewsHandler, deleteNewsHandler } from '../../controllers/admin/newsController.mjs'
import { upload, parseForm } from '../../models/admin/upload.mjs'
import { validateNewsCreateRequest } from '../../middleware/admin/newsValidation.mjs'
import { uploadImage } from '../../controllers/admin/uploadImageController.mjs'

const router = express.Router()

router
	.route('/')
	.get(getNews)
	.post(parseForm, validateNewsCreateRequest, createNews)

router.get('/new', getNewNewsForm)
router.post('/add-image', upload.single('single'), uploadImage)

// /news/:id - конкретна новина
router
	.route('/:id')
	.get(getOneNews) // GET /news/:id - деталі новини
	.put(parseForm, validateNewsCreateRequest, updateNewsHandler) // PUT /news/:id - оновлення новини
	.delete(deleteNewsHandler) // DELETE /news/:id - видалення новини

// /news/:id/edit - форма редагування
router.get('/:id/edit', getEditNewsForm)

export default router
