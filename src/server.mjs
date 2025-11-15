import express from 'express'
import { PATH, ADMIN } from './config/index.mjs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import cors from 'cors'
import session from 'express-session'
import methodOverride from 'method-override'

import apiRouter from './routes/api/index.mjs'
import webRouter from './routes/web/index.mjs'
import adminRouter from './routes/admin/index.mjs'

import { expressErrorHandler, setupGlobalErrorHandlers } from './middleware/errorHandlers.mjs'
import { basicAuth } from './middleware/basicAuth.mjs'

import { SERVER_CONFIG } from './config/index.mjs'
import { HTTP_STATUS } from './config/http.mjs'
import * as logger from './utils/logger.mjs'

// === Get __dirname for ES modules ===
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// === Initialize Express app ===
const app = express()

// === Setup global error handlers (uncaught exceptions, rejections, etc.) ===
setupGlobalErrorHandlers()

// === CORS configuration ===
app.use(
	cors({
		origin: 'http://localhost:5173',
		methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
		allowedHeaders: ['Content-Type', 'Authorization']
	})
)

// === Template engine: EJS ===
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// === Body parsers ===
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Method override для підтримки PUT та DELETE запитів
app.use(methodOverride('_method'))

// === Global template variables (available in all EJS views) ===
app.locals.PATH = PATH
app.locals.ADMIN = ADMIN

app.use((req, res, next) => {
	res.locals.navigationRoutes = [
		{ path: '/', label: 'Home' },
		{ path: '/posts', label: 'Publications' },
		{ path: '/users', label: 'The Team' },
		{ path: '/research', label: 'Research' },
		{ path: '/news', label: 'News' },
		{ path: '/funding', label: 'Funding' },
		{ path: '/contact', label: 'Contact' }
	]

	// Default; will be overridden by session middleware
	res.locals.isLoggedIn = false
	next()
})

// === Static files ===
app.use(express.static(path.join(__dirname, 'public')))
app.use('/adminlte', express.static(path.join(__dirname, '../public/adminlte')))

// === Session middleware ===
app.use(
	session({
		secret: process.env.SESSION_SECRET || 'supersecret',
		resave: false,
		saveUninitialized: false,
		cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
	})
)

// === Update isLoggedIn based on session ===
app.use((req, res, next) => {
	res.locals.isLoggedIn = req.session.isLoggedIn || false
	next()
})

// === Request logger ===
app.use((req, res, next) => {
	logger.log(`${req.method} ${req.url}`)
	next()
})

// === Routes ===
app.use('/api', basicAuth, apiRouter)
app.use('/admin', basicAuth, adminRouter)
app.use('/', webRouter)


// === Development-only test route for 500 errors ===
if (process.env.NODE_ENV === 'development') {
	app.get('/debug/error', (req, res, next) => {
		const testError = new Error('Test 500 error: manual trigger from /debug/error')
		testError.stack += '\n-- Simulated for debugging your error page --'
		next(testError) // Passes error to expressErrorHandler
	})
}

// === Development-only test route for 404 page ===
if (process.env.NODE_ENV === 'development') {
	app.get('/debug/404', (req, res) => {
		res.status(HTTP_STATUS.NOT_FOUND).render('404', { path: '/debug/404 (test)' })
	})
}

// 404 Handler: JSON для API, EJS для Web
app.use((req, res, next) => {
	const requestedPath = req.originalUrl

	if (req.path.startsWith('/api/')) {
		return res.status(HTTP_STATUS.NOT_FOUND).json({
			success: false,
			error: 'API endpoint not found',
			path: requestedPath
		})
	}
	// HTML 404 для Web
	logger.log(`Сторінку не знайдено: ${requestedPath}`)
	res.status(HTTP_STATUS.NOT_FOUND).render('404', { path: requestedPath })
})

// === Error middleware (must come last) ===
app.use(expressErrorHandler)

// === Server lifecycle control ===
let server

export const startServer = (port = SERVER_CONFIG.PORT, host = SERVER_CONFIG.HOST) => {
	server = app.listen(port, host, () => {
		logger.log(
			`✅ Express сервер запущено на http://${host}:${port} у середовищі "${SERVER_CONFIG.ENV}"`
		)
	})
	return server
}

export const stopServer = () => {
	if (server) {
		server.close(() => logger.log('Сервер закрито'))
	}
}

// === Graceful shutdown signals ===
process.on('SIGTERM', () => {
	logger.log('SIGTERM отримано, закриваємо сервер')
	stopServer()
	process.exit(0)
})

process.on('SIGINT', () => {
	logger.log('SIGINT отримано, закриваємо сервер')
	stopServer()
	process.exit(0)
})
