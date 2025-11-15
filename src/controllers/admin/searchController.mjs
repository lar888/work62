import { HTTP_STATUS } from '../../config/http.mjs'
import { searchPosts } from '../../models/admin/search.mjs'
import * as logger from '../../utils/logger.mjs'

export const searchPostsController = (req, res) => {
  try {
    const { s } = req.query
    logger.log(`Пошук статей: "${s}"`)

    const results = searchPosts(s)

    res.render('layouts/layout_admin', {
      title: 'Пошук статей',
      body: '../admin/search/index',
      results,
      query: s,
      error: null
    })
  } catch (err) {
    logger.error('Помилка пошуку статей:', err)
    res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send('Внутрішня помилка сервера')
  }
}
