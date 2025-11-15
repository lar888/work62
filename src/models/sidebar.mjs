import { getAllCategories } from './categories.mjs'
import { getAllTags } from './tags.mjs'
import { getAllPosts } from './posts.mjs'
import { injectSidebarLiveSearch } from '../utils/functions.mjs'


export const buildSidebarContext = (req) => {
	const { category, year, tag, search } = req.query
	const years = [...new Set(getAllPosts().map((p) => p.year))].sort((a, b) => b - a)


	return {
		categories: getAllCategories(),
		tags: getAllTags(),
		years,
		category,
		year,
		tag,
		search,
		sidebarSearchScript: injectSidebarLiveSearch(),
	}
}