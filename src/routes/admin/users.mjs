import express from 'express'
import { getUsers, getNewUserForm, createUser, getUser, getEditUserForm, updateUserHandler, deleteUserHandler } from '../../controllers/admin/usersController.mjs'
import { upload, parseForm } from '../../models/admin/upload.mjs'
import { validateUserCreateRequest } from '../../middleware/admin/usersValidation.mjs'
import { uploadImage } from '../../controllers/admin/uploadImageController.mjs'

const router = express.Router()

router
	.route('/')
	.get(getUsers)
	.post(parseForm, validateUserCreateRequest, createUser)

router.get('/new', getNewUserForm)
router.post('/add-image', upload.single('single'), uploadImage)

// /users/:id - конкретний учасник команди
router
	.route('/:id')
	.get(getUser) // GET /users/:id - деталі учасника команди
	.put(parseForm, validateUserCreateRequest, updateUserHandler) // PUT /users/:id - оновлення учасника команди
	.delete(deleteUserHandler) // DELETE /users/:id - видалення учасника команди

// /users/:id/edit - форма редагування
router.get('/:id/edit', getEditUserForm)

export default router
