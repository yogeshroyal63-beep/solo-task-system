import cron from "node-cron";
import Task from "../models/Task.js";
import User from "../models/User.js";
import { PENALTY_TABLE, getRankFromLevel } from "./xpCalculator.js";

export const startPunishmentCron = () => {
  // Run every hour to check for missed tasks
  cron.schedule("0 * * * *", async () => {
    try {
      const now = new Date();

      // Find all overdue, uncompleted, unpenalized tasks
      const overdueTasks = await Task.find({
        completed: false,
        missed: false,
        deadline: { $lt: now },
      });

      const userPenalties = {};

      for (const task of overdueTasks) {
        task.missed = true;
        task.penaltyApplied = true;

        const basePenalty = PENALTY_TABLE[task.difficulty] || PENALTY_TABLE.easy;
        task.penaltyXp = basePenalty;
        await task.save();

        if (!userPenalties[task.userId]) userPenalties[task.userId] = { totalPenalty: 0, tasks: [] };
        userPenalties[task.userId].totalPenalty += basePenalty;
        userPenalties[task.userId].tasks.push(task.title);
      }

      // Apply penalties to users
      for (const [userId, data] of Object.entries(userPenalties)) {
        const user = await User.findById(userId);
        if (!user) continue;

        const penalty = Math.floor(data.totalPenalty * user.penaltyMultiplier);
        user.xp = Math.max(0, user.xp - penalty);
        user.missedDays += 1;
        user.streak = 0; // Break streak on missed task
        user.punishmentActive = true;
        user.punishmentMessage = `[SYSTEM ALERT] You have failed ${data.tasks.length} quest(s): ${data.tasks.slice(0, 2).join(", ")}${data.tasks.length > 2 ? "..." : ""}. The System does not forgive weakness. ${penalty} XP has been deducted.`;
        user.rank = getRankFromLevel(user.level);

        await user.save();
      }

      if (overdueTasks.length > 0) {
        console.log(`✦ Punishment cron: processed ${overdueTasks.length} missed quests`);
      }
    } catch (err) {
      console.error("Punishment cron error:", err.message);
    }
  });

  console.log("✦ Punishment system active — The System is watching.");
};
