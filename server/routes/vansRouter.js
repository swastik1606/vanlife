import express from 'express'
import multer from 'multer'
import { createVan, getVans, getHostVans, getSingleVan, editVan, rentVan, getRentedVans, payVanRent, releaseVan } from '../controllers/vansController.js'

export const vansRouter = express.Router()
const upload = multer({
    storage: multer.memoryStorage()
})

// host routes
vansRouter.post('/create', upload.single('image'), createVan)
vansRouter.put('/edit/:id', upload.single('new-image'), editVan)
vansRouter.get('/host/all', getHostVans)

// user routes
vansRouter.get('/all', getVans)
vansRouter.get('/rent/all', getRentedVans)
vansRouter.post('/rent/pay', payVanRent)
vansRouter.get('/rent/release/:id/:sessionId', releaseVan)
vansRouter.get('/rent/:id', rentVan)
vansRouter.get('/:id', getSingleVan)