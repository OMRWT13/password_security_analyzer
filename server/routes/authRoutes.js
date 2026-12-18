import { Router } from "express";
import { body } from "express-validator";
import { login, me, register } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router=Router();
const email=body("email").isEmail().withMessage("Enter a valid email.").normalizeEmail();
const password=body("password").isLength({min:8,max:128}).withMessage("Password must be 8–128 characters.");
router.post("/register",[
 body("name").trim().isLength({min:2,max:80}).withMessage("Name must be 2–80 characters."),
 email,password
],register);
router.post("/login",[email,password],login);
router.get("/me",authMiddleware,me);
export default router;
