import { Router } from "express";
import { registerUser, userInfo, userLogin } from "../controllers/userController.js";
import { verifyToken } from "../controllers/authController.js";

const router = Router();

router.post('/register', registerUser)
router.post('/login', userLogin)
router.get('/info', verifyToken ,userInfo)

export default router;