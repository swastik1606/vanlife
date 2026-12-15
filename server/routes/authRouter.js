import express from "express"
import { loginUser, regUser, logoutUser } from "../controllers/authController.js"
import sql from "../sql/db.js"

export const authRouter = express.Router()

authRouter.post('/login', loginUser)
authRouter.post('/register', regUser)
authRouter.get('/logout', logoutUser)
authRouter.get('/me', getUser)

async function getUser(req, res) {
    try {
        if (req.session.userId) {
            const user = await sql`select * from users where id=${req.session.userId}`
            return res.status(200).json({ id: user[0].id, name: user[0].name, email: user[0].email })
        }
    } catch (err) {
        console.log(err)
        return res.status(400).json("There was an error while fetching the current user!")
    }
}