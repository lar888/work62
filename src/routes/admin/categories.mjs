import express from 'express'
import { getCategories, getNewCategoryForm, createCategory, getCategory, getEditCategoryForm, updateCategoryHandler, deleteCategoryHandler } from '../../controllers/admin/categoryController.mjs'
import { upload, parseForm } from '../../models/admin/upload.mjs'
import { validateCategoryCreateRequest } from '../../middleware/admin/categoriesValidation.mjs'
import { uploadImage } from '../../controllers/admin/uploadImageController.mjs'

const router = express.Router()

router
	.route('/')
	.get(getCategories)
	.post(parseForm, validateCategoryCreateRequest, createCategory)

router.get('/new', getNewCategoryForm)
router.post('/add-image', upload.single('single'), uploadImage)

// /categories/:id - конкретна категорія
router
	.route('/:id')
	.get(getCategory) // GET /categories/:id - деталі категорії
	.put(parseForm, validateCategoryCreateRequest, updateCategoryHandler) // PUT /categories/:id - оновлення категорії
	.delete(deleteCategoryHandler) // DELETE /categories/:id - видалення категорії

// /categories/:id/edit - форма редагування
router.get('/:id/edit', getEditCategoryForm)

export default router
