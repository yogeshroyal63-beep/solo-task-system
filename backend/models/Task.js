import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard", "boss"],
      default: "easy",
    },
    xpReward: { type: Number, required: true },
    deadline: { type: Date, required: true },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
    missed: { type: Boolean, default: false },
    penaltyApplied: { type: Boolean, default: false },
    penaltyXp: { type: Number, default: 0 },

    // AI-suggested difficulty
    aiDifficultyHint: { type: String, default: null },
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);
export default Task;
