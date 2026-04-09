import express from "express";
import { getSystemAssessment, suggestDifficulty } from "../controllers/ai.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/assessment", getSystemAssessment);
router.post("/suggest-difficulty", suggestDifficulty);

export default router;
