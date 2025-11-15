import { cloneInitialPostTags } from "../data/db_postTags.mjs"

export let postTags = cloneInitialPostTags()

export const getTagsForPost = (postId) => postTags.filter(pt => pt.post_id === Number(postId)).map(pt => pt.tag_id)

export const getPostsForTag = (tagId) => postTags.filter(pt => pt.tag_id === Number(tagId)).map(pt => pt.post_id)

export const addTagToPost = (postId, tagId) => {
	postTags.push({ post_id: Number(postId), tag_id: Number(tagId) })
}

export const removeTagsForPost = (postId) => {
	postTags = postTags.filter(pt => pt.post_id !== Number(postId))
}

export const removeTagFromPost = (postId, tagId) => {
	postTags = postTags.filter(pt => !(pt.post_id === Number(postId) && pt.tag_id === Number(tagId)))
}