import { cloneInitialTags } from "../data/db_tags.mjs"
import { slugify } from "../utils/slugify.mjs"

export let tags = cloneInitialTags()

export const getNextId = () => tags.length > 0 ? Math.max(...tags.map(t => t.id)) + 1 : 1

export const getTagById = (id) => tags.find(t => t.id === parseInt(id))

export const getAllTags = () => [...tags]

export const addTag = (tag) => {
	const newTag = { id: getNextId(), title: String(tag.title || '').trim(), alias: slugify(tag.alias || tag.title || '') }
	tags.push(newTag)
	return newTag
}

export const updateTag = (id, updatedData) => {
	const index = tags.findIndex((t) => t.id === parseInt(id))
	if (index === -1) return null
	tags[index] = { ...tags[index], ...updatedData, alias: slugify(updatedData.alias || updatedData.title || tags[index].title) }
	return tags[index]
}

export const replaceTag = (id, newTagData) => {
	const index = tags.findIndex(t => t.id === parseInt(id))
	if (index === -1) return null
	tags[index] = { ...tags[index], ...newTagData, alias: slugify(newTagData.alias || newTagData.title || tags[index].title) }
	return tags[index]
}

export const patchTag = (id, partialTagData) => replaceTag(id, partialTagData)

export const deleteTag = (id) => {
	const index = tags.findIndex(t => t.id === parseInt(id))
	if (index !== -1) return tags.splice(index, 1)[0]
	return null
}

export const validateTag = (tag) => {
	if (!tag) return false
	if (!Number.isInteger(tag.id) || Number.isNaN(tag.id)) return false
	if (typeof tag.title !== 'string' || tag.title.trim() === '') return false
	return true
}

export const validatePatchTag = (updates) => {
	if (!updates || typeof updates !== 'object') return false
	if (updates.title === undefined) return false
	if (updates.title !== undefined) {
		if (typeof updates.title !== 'string' || updates.title.trim() === '') return false
	}
	return true
}

export const validatePutTag = (tag) => {
	if (!tag) return false
	if (typeof tag.title !== 'string' || tag.title.trim() === '') return false
	return true
}