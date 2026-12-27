import { getMe } from "../controllers/authController";
import { protect } from "../middleware/auth";
import Router from 'express'

const router = Router()

router.get('/me',protect,getMe)

export default router
