import { HTTP_STATUS } from '../../config/http.mjs'
import { buildErrorResponse } from '../../utils/functions.mjs'

/**
 * Validate incoming user data before controller logic runs
 */
export const validateUserCreateRequest = (req, res, next) => {
	const { member, description, image } = req.body

	// 🧩 Basic required field checks
	if (!member || !description) {
		console.warn('❌ Невірні дані учасника команди:', req.body)
		return buildErrorResponse(
			res,
			HTTP_STATUS.BAD_REQUEST,
			'Всі обовʼязкові поля мають бути заповнені!'
		)
	}

	// 🧩 Type checks
	if (typeof member !== 'string' || typeof description !== 'string') {
		return buildErrorResponse(res, HTTP_STATUS.BAD_REQUEST, 'Поле "member" та "description" повинні бути текстовими!')
	}

	// 🧩 Image path normalization
	req.body.image = image?.trim() || ''

	next()
}
