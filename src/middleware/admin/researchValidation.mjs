import { HTTP_STATUS } from '../../config/http.mjs'
import { buildErrorResponse } from '../../utils/functions.mjs'

/**
 * Validate incoming user data before controller logic runs
 */
export const validateResearchCreateRequest = (req, res, next) => {
	const { title, description, image } = req.body

	// 🧩 Basic required field checks
	if (!title || !description) {
		console.warn('❌ Невірні дані дослідження:', req.body)
		return buildErrorResponse(
			res,
			HTTP_STATUS.BAD_REQUEST,
			'Всі обовʼязкові поля мають бути заповнені!'
		)
	}

	// 🧩 Type checks
	if (typeof title !== 'string' || typeof description !== 'string') {
		return buildErrorResponse(res, HTTP_STATUS.BAD_REQUEST, 'Поле "title" та "description" повинні бути текстовими!')
	}

	// 🧩 Image path normalization
	req.body.image = image?.trim() || ''

	next()
}
