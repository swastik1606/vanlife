import express from 'express'
import { regHost, getHost } from '../controllers/hostController.js'

export const hostAuthRouter= express.Router()

hostAuthRouter.post('/register', regHost)
hostAuthRouter.get('/me', getHost)