import express from 'express'
import multer from 'multer'
import { createVan, getVans } from '../controllers/vansController.js'

export const vansRouter = express.Router()
const upload = multer({ storage: multer.memoryStorage() })

vansRouter.post('/create', upload.single('image'), createVan)
vansRouter.get('/all', getVans)