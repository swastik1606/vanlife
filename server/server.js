import epxress from 'express'
import dotenv from 'dotenv'
import session from 'express-session'
import cors from 'cors'
import { authRouter } from './routes/authRouter.js'

dotenv.config()

const app = epxress()
const PORT = 8000
const secret = process.env.SESSION_SECRET

app.use(cors())
app.use(epxress.json())
app.use(session({
    secret: secret,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60 * 24
    }
}))

app.use('/auth', authRouter)

app.listen(() => console.log(`listening on port ${PORT}`), PORT)