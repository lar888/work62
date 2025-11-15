import { cloneInitialCategories } from "../data/db_categories.mjs"
import { slugify } from "../utils/slugify.mjs"

export let categories = cloneInitialCategories()

export const getNextId = () => categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1

export const getCategoryById = (id) => categories.find(c => c.id === parseInt(id))

export const getAllCategories = () => [...categories]

export const addCategory = (category) => {
	const newCategory = {
		id: getNextId(),
		title: String(category.title || '').trim(),
		alias: slugify(category.alias || category.title || '')
	}
	categories.push(newCategory)
	return newCategory
}

export const updateCategory = (id, updatedData) => {
	const index = categories.findIndex((c) => c.id === parseInt(id))
	if (index === -1) return null
	categories[index] = { ...categories[index], ...updatedData, alias: slugify(updatedData.alias || updatedData.title || categories[index].title) }
	return categories[index]
}

export const replaceCategory = (id, newCategoryData) => updateCategory(id, newCategoryData)

export const patchCategory = (id, partialCategoryData) => updateCategory(id, partialCategoryData)

export const deleteCategory = (id) => {
	const index = categories.findIndex(c => c.id === parseInt(id))
	if (index !== -1) return categories.splice(index, 1)[0]
	return null
}

export const validateCategory = (category) => {
	if (!category) return false
	if (!Number.isInteger(category.id) || Number.isNaN(category.id)) return false
	if (typeof category.title !== 'string' || category.title.trim() === '') return false
	return true
}

export const validatePatchCategory = (updates) => {
	if (!updates || typeof updates !== 'object') return false
	if (updates.title === undefined) return false
	if (updates.title !== undefined) {
		if (typeof updates.title !== 'string' || updates.title.trim() === '') return false
	}
	return true
}

export const validatePutCategory = (category) => {
	if (!category) return false
	if (typeof category.title !== "string" || category.title.trim() === "") return false
	return true
}