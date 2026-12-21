import dotenv from 'dotenv'
import express from 'express'
import session from 'express-session'
import cors from 'cors'
import connectPgSimple from 'connect-pg-simple'
import Stripe from 'stripe'
import { v2 as cloudinary } from 'cloudinary'
import { pool } from './sql/db.js'
import { authRouter } from './routes/authRouter.js'
import { hostAuthRouter } from './routes/hostAuthRouter.js'
import { vansRouter } from './routes/vansRouter.js'

dotenv.config()

const app = express()
const PORT = 8000
const secret = process.env.SESSION_SECRET
const PgSession = connectPgSimple(session)
export const stripe = new Stripe(process.env.STRIPE_SECERT_KEY)

app.set('trust proxy', 1)

app.use(cors())
app.use(express.json())
app.use(session({
    store: new PgSession({ pool, createTableIfMissing: true }),
    secret: secret,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24
    }
}))
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
});

app.use('/api/auth', authRouter)
app.use('/api/host', hostAuthRouter)
app.use('/api/vans', vansRouter)

if (!process.env.VERCEL) {
    app.listen(PORT, () => console.log(`listening on port ${PORT}`))
}

export default app;