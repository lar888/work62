import express from 'express'
import { getLogin, postLogin, getLogout } from '../../controllers/authController.mjs'

const router = express.Router()

router
	.route('/')
	.get(getLogin)
	.post(postLogin)

router.get('/logout', getLogout)

export default router
