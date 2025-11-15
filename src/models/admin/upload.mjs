import multer from 'multer'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

// Path helpers
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const uploadDir = path.join(__dirname, '../../public/images/base')

// Ensure directory exists
if (!fs.existsSync(uploadDir)) {
	fs.mkdirSync(uploadDir, { recursive: true })
}

// === Multer configuration ===
const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, uploadDir),
	filename: (req, file, cb) => {
		const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
		const ext = path.extname(file.originalname)
		cb(null, `${uniqueSuffix}${ext}`)
	}
})

// === File filters ===
const upload = multer({
	storage,
	fileFilter: (req, file, cb) => {
		const allowed = /jpeg|jpg|png|gif|webp/i
		const ext = path.extname(file.originalname)
		if (!allowed.test(ext)) return cb(new Error('Дозволені лише зображення!'))
		cb(null, true)
	}
})

// === For parsing text-only forms ===
const parseForm = multer().none()

export { upload, parseForm }
