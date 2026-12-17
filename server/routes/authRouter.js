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
            const host = await sql`select * from hosts where user_id=${user[0].id}`
            return res.status(200).json({ id: user[0].id, name: user[0].name, email: user[0].email, isHost: host[0].host_id > 0 ? true : false })
        } else {
            return res.status(400).json({ error: "User is not logged in!" })
        }
    } catch (err) {
        console.log(err)
        return res.status(400).json("There was an error while fetching the current user!")
    }
}