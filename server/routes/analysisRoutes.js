import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { clearAnalyses, createAnalysis, deleteAnalysis, getAnalyses, getAnalysis } from "../controllers/analysisController.js";

const router=Router();
router.use(authMiddleware);
router.post("/",createAnalysis);
router.get("/",getAnalyses);
router.get("/:id",getAnalysis);
router.delete("/:id",deleteAnalysis);
router.delete("/",clearAnalyses);
export default router;
