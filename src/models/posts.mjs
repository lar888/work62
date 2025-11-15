import { cloneInitialPosts } from "../data/db_posts.mjs"
import { slugify } from "../utils/slugify.mjs"

// Categories & tags
import { getAllCategories, getCategoryById } from "./categories.mjs"
import { getAllTags, getTagById } from "./tags.mjs"

// Post-tag relations
import {
	postTags,
	getTagsForPost,
	addTagToPost,
	removeTagsForPost
} from "./postTags.mjs"

export let posts = cloneInitialPosts()

// ----------------------------------
// Helpers
// ----------------------------------

export const getNextId = () =>
	posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1

const formatPostResponse = (post) => {
	const category = getAllCategories().find(c => c.id === post.category_id)?.title || null

	const tagIds = getTagsForPost(post.id)
	const relatedTags = getAllTags().filter(t => tagIds.includes(t.id))

	return {
		id: post.id,
		title: post.title,
		description: post.description,
		category,
		tags: relatedTags,
		year: post.year,
		image: post.image,
		selected: post.selected
	}
}

export const findCategoryIdByTitle = (title) => {
	if (!title) return null
	const found = getAllCategories().find(c => c.title.toLowerCase() === String(title).toLowerCase())
	return found?.id || null
}

export const findTagIdByTitle = (title) => {
	if (!title) return null
	const found = getAllTags().find(t => t.title.toLowerCase() === String(title).toLowerCase())
	return found?.id || null
}

// ----------------------------------
// Getters
// ----------------------------------
export const getPostById = (id) => {
	const post = posts.find((p) => p.id === Number(id))
	return post ? formatPostResponse(post) : null
}

export const getAllPosts = () => posts.map(formatPostResponse)

// ----------------------------------
// CRUD
// ----------------------------------
export const addPost = (post) => {
	const id = getNextId()
	const alias = slugify(post.title)

	const category_id = findCategoryIdByTitle(post.category)
	if (!category_id) throw new Error(`Unknown category: ${post.category}`)

	const newPost = {
		id,
		title: post.title,
		alias,
		description: post.description,
		category_id,
		year: post.year,
		image: post.image,
		selected: post.selected ?? false
	}

	posts.push(newPost)

	// Tags
	if (Array.isArray(post.tags)) {
		post.tags.forEach(tagName => {
			const tag_id = findTagIdByTitle(tagName)
			if (!tag_id) throw new Error(`Unknown tag: ${tagName}`)
			addTagToPost(id, tag_id)
		})
	}

	return formatPostResponse(newPost)
}

export const updatePost = (id, updatedData) => {
	const index = posts.findIndex((p) => p.id === Number(id))
	if (index === -1) return null

	const category_id = findCategoryIdByTitle(updatedData.category)
	if (!category_id) throw new Error(`Unknown category: ${updatedData.category}`)

	posts[index] = {
		...posts[index],
		title: updatedData.title,
		description: updatedData.description,
		category_id,
		year: updatedData.year,
		image: updatedData.image,
		selected: updatedData.selected ?? false
	}

	// Update tags: remove old, add new
	removeTagsForPost(id)

	updatedData.tags.forEach(tagName => {
		const tag_id = findTagIdByTitle(tagName)
		if (!tag_id) throw new Error(`Unknown tag: ${tagName}`)
		addTagToPost(Number(id), tag_id)
	})

	return formatPostResponse(posts[index])
}

export const replacePost = (id, newPostData) => {
	const index = posts.findIndex(p => p.id === Number(id))
	if (index === -1) return null

	const category_id = findCategoryIdByTitle(newPostData.category)
	if (!category_id) throw new Error(`Unknown category: ${newPostData.category}`)

	const updatedPost = {
		id: posts[index].id,
		title: newPostData.title,
		alias: slugify(newPostData.title),
		description: newPostData.description,
		category_id,
		year: newPostData.year,
		image: newPostData.image,
		selected: newPostData.selected ?? false
	}

	posts[index] = updatedPost

	// Replace tags
	removeTagsForPost(id)
	newPostData.tags.forEach(tagName => {
		const tag_id = findTagIdByTitle(tagName)
		if (!tag_id) throw new Error(`Unknown tag: ${tagName}`)
		addTagToPost(updatedPost.id, tag_id)
	})

	return formatPostResponse(updatedPost)
}

export const patchPost = (id, partial) => {
	const index = posts.findIndex((p) => p.id === Number(id))
	if (index === -1) return null

	// Category update
	if (partial.category) {
		const category_id = findCategoryIdByTitle(partial.category)
		if (!category_id) throw new Error(`Unknown category: ${partial.category}`)
		partial.category_id = category_id
		delete partial.category
	}

	// Update post fields
	posts[index] = { ...posts[index], ...partial }

	// Update alias if title changed
	if (partial.title) {
		posts[index].alias = slugify(posts[index].title)
	}

	// Update tags
	if (partial.tags) {
		removeTagsForPost(id)
		partial.tags.forEach(tagName => {
			const tag_id = findTagIdByTitle(tagName)
			if (!tag_id) throw new Error(`Unknown tag: ${tagName}`)
			addTagToPost(posts[index].id, tag_id)
		})
	}

	return formatPostResponse(posts[index])
}

export const deletePost = (id) => {
	const index = posts.findIndex((p) => p.id === Number(id))
	if (index === -1) return null

	const deleted = posts[index]
	posts.splice(index, 1)
	removeTagsForPost(id)

	return formatPostResponse(deleted)
}

// ----------------------------------
// Filtering
// ----------------------------------
export const getFilteredPosts = (query) => {
	const { category, year, tag, search } = query
	let filtered = [...posts]

	// Category filter
	if (category) {
		const cat = getAllCategories().find(c => c.alias === category)
		if (cat) filtered = filtered.filter(p => p.category_id === cat.id)
	}

	// Year
	if (year && !isNaN(Number(year))) {
		filtered = filtered.filter(p => p.year === Number(year))
	}

	// Tag
	if (tag) {
		const tagItem = getAllTags().find(t => t.alias === tag)
		if (tagItem) {
			const tagged = postTags.filter(pt => pt.tag_id === tagItem.id).map(pt => pt.post_id)
			filtered = filtered.filter(p => tagged.includes(p.id))
		}
	}

	// Search
	if (search) {
		const q = search.toLowerCase()
		filtered = filtered.filter(
			p =>
				p.title.toLowerCase().includes(q) ||
				p.description.toLowerCase().includes(q)
		)
	}

	return filtered.map(formatPostResponse)
}

// ----------------------------------
// Selected posts
// ----------------------------------
export const getSelectedPublications = () => {
	try {
		return posts
			.filter(p => p.selected === true)
			.map(formatPostResponse)
	} catch (error) {
		console.error("Помилка при виборі публікацій:", error)
		return []
	}
}

// ----------------------------------
// Validation (unchanged from old version)
// ----------------------------------
export const validatePost = (post) => {
	if (!post) return false
	if (!Number.isInteger(post.id) || Number.isNaN(post.id)) return false
	if (typeof post.title !== "string" || post.title.trim() === "") return false
	if (typeof post.description !== "string" || post.description.trim() === "") return false
	if (typeof post.category !== "string" || post.category.trim() === "") return false
	if (!Array.isArray(post.tags) ||
		post.tags.length === 0 ||
		!post.tags.every(tag => typeof tag === "string" && tag.trim() !== ""))
		return false
	if (!Number.isInteger(post.year) || post.year <= 0) return false
	if (typeof post.image !== "string" || post.image.trim() === "") return false
	if (typeof post.selected !== "boolean") return false
	return true
}

export const validatePatchPost = (updates) => {
	if (!updates || typeof updates !== "object") return false
	if (
		updates.title === undefined &&
		updates.description === undefined &&
		updates.category === undefined &&
		updates.tags === undefined &&
		updates.year === undefined &&
		updates.image === undefined &&
		updates.selected === undefined
	) return false
	if (updates.title !== undefined && (typeof updates.title !== "string" || updates.title.trim() === "")) return false
	if (updates.description !== undefined && (typeof updates.description !== "string" || updates.description.trim() === "")) return false
	if (updates.category !== undefined && (typeof updates.category !== "string" || updates.category.trim() === "")) return false
	if (updates.tags !== undefined) {
		if (
			!Array.isArray(updates.tags) ||
			updates.tags.length === 0 ||
			!updates.tags.every(tag => typeof tag === "string" && tag.trim() !== "")
		) return false
	}
	if (updates.year !== undefined && (!Number.isInteger(updates.year) || updates.year < 2015)) return false
	if (updates.image !== undefined && (typeof updates.image !== "string" || updates.image.trim() === "")) return false
	if (updates.selected !== undefined && typeof updates.selected !== "boolean") return false
	return true
}

export const validatePutPost = (post) => {
	if (!post) return false
	if (typeof post.title !== "string" || post.title.trim() === "") return false
	if (typeof post.description !== "string" || post.description.trim() === "") return false
	if (typeof post.category !== "string" || post.category.trim() === "") return false
	if (!Array.isArray(post.tags) ||
		post.tags.length === 0 ||
		!post.tags.every(tag => typeof tag === "string" && tag.trim() !== ""))
		return false
	if (!Number.isInteger(post.year) || post.year <= 0) return false
	if (typeof post.image !== "string" || post.image.trim() === "") return false
	if (typeof post.selected !== "boolean") return false
	return true
}
