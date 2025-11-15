import { HTTP_STATUS } from '../../config/http.mjs'
import { buildErrorResponse } from '../../utils/functions.mjs'

/**
 * Validate incoming post data before controller logic runs
 */
export const validatePostCreateRequest = (req, res, next) => {
	const { title, description, category, tags, year, image } = req.body

	// 🧩 Basic required field checks
	if (!title || !description || !category || !year) {
		console.warn('❌ Невірні дані статті:', req.body)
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

	// 🧩 Year validation
	const currentYear = new Date().getFullYear()
	if (isNaN(year) || year < 1900 || year > currentYear + 1) {
		return buildErrorResponse(res, HTTP_STATUS.BAD_REQUEST, 'Поле "year" містить недопустиме значення!')
	}

	// 🧩 Tags validation (optional)
	if (tags && !Array.isArray(tags)) {
		return buildErrorResponse(res, HTTP_STATUS.BAD_REQUEST, 'Поле "tags" повинно бути масивом!')
	}

	// 🧩 Image path normalization
	req.body.image = image?.trim() || ''

	next()
}
