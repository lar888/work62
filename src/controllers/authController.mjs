import { HTTP_STATUS } from "../config/http.mjs"

// === GET /login (renders login page or modal) ===
export const getLogin = (req, res) => {
	res.render('partials/adminLoginModal', { error: null })
}

// === POST /login (handles login form submission) ===
export const postLogin = (req, res) => {
	const { username, password } = req.body

	if (username === 'admin' && password === '12345') {
		req.session.isLoggedIn = true
		return res.redirect('/')
	}

	res.status(HTTP_STATUS.UNAUTHORIZED).render('partials/adminLoginModal', {
		error: 'Invalid username or password.'
	})
}

// === GET /logout ===
export const getLogout = (req, res) => {
	req.session.destroy((err) => {
		if (err) console.error('Error destroying session:', err)
		res.redirect('/')
	})
}
