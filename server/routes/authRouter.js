import express from "express"
import { loginUser, regUser, logoutUser } from "../controllers/authController.js"

export const authRouter = express.Router()

authRouter.post('/login', loginUser)
authRouter.post('/register', regUser)
authRouter.get('/logout', logoutUser)