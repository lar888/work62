import { Router } from "express"
import homeRouter from './home.mjs'
import authRouter from './auth.mjs'
import contactRouter from './contact.mjs'
import fundingRouter from './funding.mjs'
import usersRouter from './users.mjs'
import researchRouter from './research.mjs'
import newsRouter from './news.mjs'
import postsRouter from './posts.mjs'

const web = Router()

// Підключення роутерів
web.use('/', homeRouter) // Головна сторінка
web.use('/login', authRouter)
web.use('/contact', contactRouter)
web.use('/funding', fundingRouter)
web.use('/users', usersRouter)
web.use('/research', researchRouter)
web.use('/news', newsRouter)
web.use('/posts', postsRouter)

export default web