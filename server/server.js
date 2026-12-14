import epxress from 'express'
import dotenv from 'dotenv'
import session from 'express-session'
import cors from 'cors'
import connectPgSimple from 'connect-pg-simple'
import { pool } from './sql/db.js'
import { authRouter } from './routes/authRouter.js'
import { hostAuthRouter } from './routes/hostAuthRouter.js'

dotenv.config()

const app = epxress()
const PORT = 8000
const secret = process.env.SESSION_SECRET
const PgSession = connectPgSimple(session)

app.use(cors())
app.use(epxress.json())
app.use(session({
    store: new PgSession({ pool, createTableIfMissing: true }),
    secret: secret,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60 * 24
    }
}))

app.use('/api/auth', authRouter)
app.use('/api/host', hostAuthRouter)

app.listen(PORT, () => console.log(`listening on port ${PORT}`))