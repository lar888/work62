import express from 'express'
import { getPosts, getNewPostForm, createPost, getPost, getEditPostForm, updatePostHandler, deletePostHandler } from '../../controllers/admin/postController.mjs'
import { upload, parseForm } from '../../models/admin/upload.mjs'
import { validatePostCreateRequest } from '../../middleware/admin/postsValidation.mjs'
import { uploadImage } from '../../controllers/admin/uploadImageController.mjs'

const router = express.Router()

router
	.route('/')
	.get(getPosts)
	.post(parseForm, validatePostCreateRequest, createPost)

router.get('/new', getNewPostForm)
router.post('/add-image', upload.single('single'), uploadImage)

// /posts/:id - конкретна стаття
router
	.route('/:id')
	.get(getPost) // GET /posts/:id - деталі статті
	.put(parseForm, validatePostCreateRequest, updatePostHandler) // PUT /posts/:id - оновлення статті
	.delete(deletePostHandler) // DELETE /posts/:id - видалення статті

// /posts/:id/edit - форма редагування
router.get('/:id/edit', getEditPostForm)

export default router
