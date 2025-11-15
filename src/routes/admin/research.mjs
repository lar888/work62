import express from 'express'
import { getNewResearchForm, createResearch, getResearch, getOneResearch, getEditResearchForm, updateResearchHandler, deleteResearchHandler } from '../../controllers/admin/researchController.mjs'
import { upload, parseForm } from '../../models/admin/upload.mjs'
import { validateResearchCreateRequest } from '../../middleware/admin/researchValidation.mjs'
import { uploadImage } from '../../controllers/admin/uploadImageController.mjs'

const router = express.Router()

router
	.route('/')
	.get(getResearch)
	.post(parseForm, validateResearchCreateRequest, createResearch)

router.get('/new', getNewResearchForm)
router.post('/add-image', upload.single('single'), uploadImage)

// /research/:id - конкретне дослідження
router
	.route('/:id')
	.get(getOneResearch) // GET /research/:id - деталі дослідження
	.put(parseForm, validateResearchCreateRequest, updateResearchHandler) // PUT /research/:id - оновлення дослідження
	.delete(deleteResearchHandler) // DELETE /research/:id - видалення дослідження

// /research/:id/edit - форма редагування
router.get('/:id/edit', getEditResearchForm)

export default router
