import express from 'express'
import { getTags, getNewTagForm, createTag, getTag, getEditTagForm, updateTagHandler, deleteTagHandler } from '../../controllers/admin/tagController.mjs'
import { upload, parseForm } from '../../models/admin/upload.mjs'
import { validateTagCreateRequest } from '../../middleware/admin/tagsValidation.mjs'
import { uploadImage } from '../../controllers/admin/uploadImageController.mjs'

const router = express.Router()

router
	.route('/')
	.get(getTags)
	.post(parseForm, validateTagCreateRequest, createTag)

router.get('/new', getNewTagForm)
router.post('/add-image', upload.single('single'), uploadImage)

// /tags/:id - конкретний тег
router
	.route('/:id')
	.get(getTag) // GET /tags/:id - деталі тега
	.put(parseForm, validateTagCreateRequest, updateTagHandler) // PUT /tags/:id - оновлення тега
	.delete(deleteTagHandler) // DELETE /tags/:id - видалення тега

// /tags/:id/edit - форма редагування
router.get('/:id/edit', getEditTagForm)

export default router
