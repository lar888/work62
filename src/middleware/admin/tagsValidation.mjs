import { HTTP_STATUS } from '../../config/http.mjs'
import { buildErrorResponse } from '../../utils/functions.mjs'

/**
 * Validate incoming user data before controller logic runs
 */
export const validateTagCreateRequest = (req, res, next) => {
	const { title } = req.body

	// 🧩 Basic required field checks
	if (!title) {
		console.warn('❌ Невірні дані тега:', req.body)
		return buildErrorResponse(
			res,
			HTTP_STATUS.BAD_REQUEST,
			'Поле обовʼязково має бути заповнене!'
		)
	}

	// 🧩 Type checks
	if (typeof title !== 'string') {
		return buildErrorResponse(res, HTTP_STATUS.BAD_REQUEST, 'Поле "title" повинне бути текстовим!')
	}

	next()
}
