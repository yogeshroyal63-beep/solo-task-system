import express from "express";
import { register, login, selectClass, getMe } from "../controllers/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.patch("/select-class", authMiddleware, selectClass);
router.get("/me", authMiddleware, getMe);

export default router;
