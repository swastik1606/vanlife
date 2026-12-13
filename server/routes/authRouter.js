import express from "express"
import { loginUser, regUser, logoutUser } from "../controllers/authController.js"

export const authRouter = express.Router()

authRouter.post('/login', loginUser)
authRouter.post('/register', regUser)
authRouter.get('/logout', logoutUser)
authRouter.get('/me', getUser)

function getUser(req, res) {
    return res.status(200).json({ id: req.session.userId })
}