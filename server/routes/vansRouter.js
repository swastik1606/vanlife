import express from 'express'
import multer from 'multer'
import { createVan, getVans, getHostVans, getSingleVan } from '../controllers/vansController.js'

export const vansRouter = express.Router()
const upload = multer({
    storage: multer.memoryStorage()
})

// host routes
vansRouter.post('/create', upload.single('image'), createVan)
vansRouter.get('/host/all', getHostVans)

// user routes
vansRouter.get('/all', getVans)
vansRouter.get('/:id', getSingleVan)