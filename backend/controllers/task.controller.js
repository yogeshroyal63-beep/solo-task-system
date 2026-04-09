import Task from "../models/Task.js";
import User from "../models/User.js";
import { XP_TABLE, PENALTY_TABLE, getStreakBonus, getRankFromLevel, xpForLevel, ACHIEVEMENTS } from "../utils/xpCalculator.js";

const checkAndGrantAchievements = async (user, completedCount) => {
  const newAchievements = [];

  const check = (key, condition) => {
    if (condition && !user.achievements.includes(key)) {
      user.achievements.push(key);
      const found = ACHIEVEMENTS.find(a => a.key === key);
      if (found) {
        user.xp += found.xpBonus;
        user.totalXpEarned += found.xpBonus;
        newAchievements.push(found);
      }
    }
  };

  check("first_quest", completedCount >= 1);
  check("tasks_10", completedCount >= 10);
  check("tasks_100", completedCount >= 100);
  check("streak_3", user.streak >= 3);
  check("streak_7", user.streak >= 7);
  check("streak_30", user.streak >= 30);
  check("rank_up_d", user.level >= 5);
  check("rank_up_s", user.level >= 30);

  return newAchievements;
};

export const createTask = async (req, res) => {
  try {
    const { title, description, difficulty, deadline } = req.body;
    if (!title || !deadline) return res.status(400).json({ message: "Title and deadline required" });

    const xpReward = XP_TABLE[difficulty] || XP_TABLE.easy;
    const task = await Task.create({
      userId: req.userId,
      title,
      description: description || "",
      difficulty: difficulty || "easy",
      xpReward,
      deadline: new Date(deadline),
    });

    res.status(201).json({ task });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getTasks = async (req, res) => {
  try {
    const { status, limit = 50 } = req.query;
    const filter = { userId: req.userId };
    if (status === "active") filter.completed = false;
    if (status === "completed") filter.completed = true;
    if (status === "missed") filter.missed = true;

    const tasks = await Task.find(filter).sort({ deadline: 1 }).limit(Number(limit));
    res.json({ tasks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const completeTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.userId });
    if (!task) return res.status(404).json({ message: "Quest not found" });
    if (task.completed) return res.status(400).json({ message: "Quest already completed" });
    if (task.missed) return res.status(400).json({ message: "Quest was missed — cannot complete" });

    task.completed = true;
    task.completedAt = new Date();
    await task.save();

    const user = await User.findById(req.userId);
    const streakBonus = getStreakBonus(user.streak);
    const baseXp = task.xpReward * user.xpMultiplier;
    const bonusXp = Math.floor(baseXp * streakBonus);
    const totalXp = Math.floor(baseXp + bonusXp);

    user.xp += totalXp;
    user.totalXpEarned += totalXp;

    // Update streak
    const today = new Date().toDateString();
    const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate).toDateString() : null;
    if (lastActive !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastActive === yesterday.toDateString()) {
        user.streak += 1;
      } else {
        user.streak = 1;
      }
      user.lastActiveDate = new Date();
    }
    if (user.streak > user.longestStreak) user.longestStreak = user.streak;

    // Level up logic
    let leveledUp = false;
    let levelsGained = 0;
    while (user.xp >= xpForLevel(user.level)) {
      user.xp -= xpForLevel(user.level);
      user.level += 1;
      levelsGained++;
      leveledUp = true;
    }
    user.rank = getRankFromLevel(user.level);
    if (user.punishmentActive) user.punishmentActive = false;

    // Check achievements
    const completedCount = await Task.countDocuments({ userId: req.userId, completed: true });
    const newAchievements = await checkAndGrantAchievements(user, completedCount);

    // Boss task achievement
    if (task.difficulty === "boss" && !user.achievements.includes("boss_slayer")) {
      user.achievements.push("boss_slayer");
      const found = ACHIEVEMENTS.find(a => a.key === "boss_slayer");
      if (found) { user.xp += found.xpBonus; newAchievements.push(found); }
    }

    await user.save();

    res.json({
      message: "Quest complete.",
      gainedXp: totalXp,
      bonusXp,
      streakBonus: `+${Math.round(streakBonus * 100)}%`,
      leveledUp,
      levelsGained,
      newLevel: user.level,
      newRank: user.rank,
      newAchievements,
      user: {
        xp: user.xp,
        level: user.level,
        rank: user.rank,
        streak: user.streak,
        achievements: user.achievements,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!task) return res.status(404).json({ message: "Quest not found" });
    res.json({ message: "Quest removed." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getStats = async (req, res) => {
  try {
    const userId = req.userId;
    const total = await Task.countDocuments({ userId });
    const completed = await Task.countDocuments({ userId, completed: true });
    const missed = await Task.countDocuments({ userId, missed: true });

    // Last 7 days completion data
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const start = new Date(d.setHours(0, 0, 0, 0));
      const end = new Date(d.setHours(23, 59, 59, 999));
      const count = await Task.countDocuments({ userId, completed: true, completedAt: { $gte: start, $lte: end } });
      last7.push({ date: start.toISOString().split("T")[0], count });
    }

    // XP by difficulty breakdown
    const xpByDifficulty = await Task.aggregate([
      { $match: { userId: (await User.findById(userId))._id, completed: true } },
      { $group: { _id: "$difficulty", totalXp: { $sum: "$xpReward" }, count: { $sum: 1 } } },
    ]);

    res.json({ total, completed, missed, completionRate: total ? Math.round((completed / total) * 100) : 0, last7, xpByDifficulty });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
