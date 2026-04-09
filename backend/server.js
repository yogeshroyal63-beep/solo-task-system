import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import { startPunishmentCron } from "./utils/punishmentCron.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);

// Health check
app.get("/api/health", (_, res) => res.json({ status: "✦ System Online", timestamp: new Date() }));

// Start punishment system
startPunishmentCron();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✦ Solo System API running on port ${PORT}`));
