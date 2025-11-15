import { HTTP_STATUS } from "../../config/http.mjs"

export const uploadImage = (req, res) => {
	try {
		if (!req.file) {
			return res.status(HTTP_STATUS.BAD_REQUEST).json({
				success: false,
				message: 'Файл не завантажено',
			})
		}

		const filename = req.file.filename
		console.log('✅ Image uploaded:', filename)

		return res.status(HTTP_STATUS.OK).json({
			success: true,
			file: filename,
		})
	} catch (err) {
		console.error('❌ Image upload error:', err)
		return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
			success: false,
			message: 'Помилка при завантаженні файлу',
		})
	}
}