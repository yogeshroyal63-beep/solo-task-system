import express from "express";
import { createTask, getTasks, completeTask, deleteTask, getStats } from "../controllers/task.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);
router.post("/", createTask);
router.get("/", getTasks);
router.get("/stats", getStats);
router.patch("/:id/complete", completeTask);
router.delete("/:id", deleteTask);

export default router;
