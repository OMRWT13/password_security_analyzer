import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { profile } from "../controllers/userController.js";
const router=Router();
router.get("/profile",authMiddleware,profile);
export default router;
