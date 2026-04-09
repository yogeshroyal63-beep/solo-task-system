import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true, minlength: 3 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },

    // Hunter Profile
    hunterClass: {
      type: String,
      enum: ["shadow_knight", "berserker", "arcane_mage", "iron_sentinel", "phantom_assassin"],
      default: null,
    },
    title: { type: String, default: "E-Rank Hunter" },
    rank: { type: String, enum: ["E", "D", "C", "B", "A", "S", "SS", "SSS"], default: "E" },

    // Stats
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    totalXpEarned: { type: Number, default: 0 },

    // Streak & Punishment
    streak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastActiveDate: { type: Date, default: null },
    missedDays: { type: Number, default: 0 },
    punishmentActive: { type: Boolean, default: false },
    punishmentMessage: { type: String, default: null },

    // Achievements unlocked
    achievements: [{ type: String }],

    // Class-specific debuff/buff multipliers (set at class selection)
    xpMultiplier: { type: Number, default: 1.0 },
    penaltyMultiplier: { type: Number, default: 1.0 },
  },
  { timestamps: true }
);

// XP required per level: level^2 * 150
userSchema.methods.xpForNextLevel = function () {
  return this.level * this.level * 150;
};

userSchema.methods.getRankFromLevel = function () {
  if (this.level >= 50) return "SSS";
  if (this.level >= 40) return "SS";
  if (this.level >= 30) return "S";
  if (this.level >= 20) return "A";
  if (this.level >= 15) return "B";
  if (this.level >= 10) return "C";
  if (this.level >= 5) return "D";
  return "E";
};

const User = mongoose.model("User", userSchema);
export default User;
