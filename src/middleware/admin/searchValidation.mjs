export const validateSearchQuery = (req, res, next) => {
	const { s } = req.query

	if (!s || s.trim().length < 2) {
		return res.render('layouts/layout_admin', {
			title: 'Пошук',
			body: '../admin/search/index',
			results: [],
			query: s || '',
			error: 'Мінімальна довжина пошуку — 2 символи.'
		})
	}

	next()
}
