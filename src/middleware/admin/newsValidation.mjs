import { HTTP_STATUS } from '../../config/http.mjs'
import { buildErrorResponse } from '../../utils/functions.mjs'

/**
 * Validate incoming user data before controller logic runs
 */
export const validateNewsCreateRequest = (req, res, next) => {
	const { image, date, description } = req.body

	// 🧩 Basic required field checks
	if (!date || !description) {
		console.warn('❌ Невірні дані новини:', req.body)
		return buildErrorResponse(
			res,
			HTTP_STATUS.BAD_REQUEST,
			'Всі обовʼязкові поля мають бути заповнені!'
		)
	}

	// 🧩 Type checks
	if (typeof date !== 'string' || typeof description !== 'string') {
		return buildErrorResponse(res, HTTP_STATUS.BAD_REQUEST, 'Поле "date" та "description" повинні бути текстовими!')
	}

	// 🧩 Image path normalization
	req.body.image = image?.trim() || ''

	next()
}
