// src/middleware/errorHandlers.mjs
import * as logger from '../utils/logger.mjs'
import { HTTP_STATUS, CONTENT_TYPE } from '../config/http.mjs'

/**
 * Express global error middleware
 * --------------------------------
 * Handles all errors thrown in routes or middleware.
 * Must have 4 parameters to be recognized by Express.
 */
export const expressErrorHandler = (err, req, res, next) => {
	logger.error('⚠️ Express middleware перехопив помилку:', err)

	// If headers already sent — delegate to default Express handler
	if (res.headersSent) {
		return next(err)
	}

	const isApiRequest =
		req.path.startsWith('/api/') ||
		req.accepts(['html', 'json']) === 'json'

	if (isApiRequest) {
		// === JSON response for API endpoints ===
		res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
			success: false,
			error: 'Внутрішня помилка сервера',
			message: process.env.NODE_ENV === 'development' ? err.message : undefined,
			stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
			path: req.originalUrl
		})
	} else {
		// === Render EJS 500 page for web routes ===
		try {
			res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).render('500', {
				errorMessage:
					process.env.NODE_ENV === 'development'
						? err?.message
						: 'Внутрішня помилка сервера',
				stack:
					process.env.NODE_ENV === 'development' ? err?.stack : null,
				requestedPath: req.originalUrl
				// navigationRoutes & isLoggedIn are already in res.locals
			})
		} catch (renderError) {
			logger.error('❌ Помилка при рендерингу шаблону 500:', renderError)
			res
				.status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
				.type(CONTENT_TYPE.TEXT)
				.send('Внутрішня помилка сервера')
		}
	}
}

/**
 * Controller-level error handler
 * --------------------------------
 * Used in catch blocks within controllers.
 * Logs the error and returns a plain-text response.
 */
export const handleControllerError = (
	error,
	res,
	message = 'Внутрішня помилка сервера'
) => {
	logger.error(message, error)
	res.statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR
	res.setHeader('Content-Type', CONTENT_TYPE.TEXT)
	res.end('Внутрішня помилка сервера')
}

/**
 * Global process-level error handlers
 * --------------------------------
 * Catches fatal errors not handled by Express or async code.
 */
export const setupGlobalErrorHandlers = () => {
	// Uncaught synchronous exceptions
	process.on('uncaughtException', (err) => {
		logger.error('💥 Необроблений виняток у процесі Node.js:', err)
	})

	// Unhandled async rejections
	process.on('unhandledRejection', (reason) => {
		logger.error('💥 Необроблена відмова промісу у процесі Node.js:', reason)
	})
}
