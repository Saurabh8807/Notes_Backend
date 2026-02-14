import {Router} from "express";
import {signupUser,loginUser,refreshAccessToken,logout } from "../controllers/auth.controller.js";
import {verifyJWT} from "../middleware/auth.middleware.js"

const authRoutes = Router();

authRoutes.post('/signup', signupUser )
authRoutes.post('/login' ,loginUser )
authRoutes.post('/refreshTokens',refreshAccessToken )
authRoutes.post('/logout',verifyJWT,logout )

export default authRoutes