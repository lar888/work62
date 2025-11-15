import 'dotenv/config'

// === Server Configuration ===
export const SERVER_CONFIG = {
	PORT: process.env.PORT || 3000,
	HOST: process.env.HOST || 'localhost',
	PROTOCOL: process.env.PROTOCOL || 'http',
	ENV: process.env.NODE_ENV || 'development',
}

// === App Base URLs (like PHP PATH & ADMIN) ===
const { PROTOCOL, HOST, PORT } = SERVER_CONFIG

// Construct base URL
const baseURL =
	SERVER_CONFIG.ENV === 'production'
		? `${PROTOCOL}://${HOST}`
		: `${PROTOCOL}://${HOST}:${PORT}`

export const PATH = baseURL
export const ADMIN = `${PATH}/admin`
