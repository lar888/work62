import { getAllPosts } from '../posts.mjs'

export const searchPosts = (query) => {
	const q = query.toLowerCase().trim()

	const posts = getAllPosts()

	return posts.filter(post => {
		return (
			post.title.toLowerCase().includes(q) ||
			post.description.toLowerCase().includes(q) ||
			(post.category && post.category.toLowerCase().includes(q))
		)
	})
}
