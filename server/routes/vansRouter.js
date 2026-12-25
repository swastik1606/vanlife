import express from 'express'
import multer from 'multer'
import { createVan, getVans, getHostVans, getSingleVan, editVan, delistVan, rentVan, getRentedVans, payVanRent, releaseVan, giveVanReview, getVanReviews, getHostReviews } from '../controllers/vansController.js'

export const vansRouter = express.Router()
const upload = multer({
    storage: multer.memoryStorage()
})

// host routes
vansRouter.post('/create', upload.single('image'), createVan)
vansRouter.put('/edit/:id', upload.single('new-image'), editVan)
vansRouter.get('/host/all', getHostVans)
vansRouter.get('/host/reviews', getHostReviews)
vansRouter.delete('/delete/:id', delistVan)

// user routes
vansRouter.get('/all', getVans)
vansRouter.get('/rent/all', getRentedVans)
vansRouter.post('/rent/pay', payVanRent)
vansRouter.post('/rent/review/:id/:sessionId', giveVanReview)
vansRouter.get('/rent/release/:id/:sessionId', releaseVan)
vansRouter.get('/rent/:id', rentVan)
vansRouter.get('/:id', getSingleVan)
vansRouter.get('/:id/reviews', getVanReviews)