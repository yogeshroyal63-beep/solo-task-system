// XP rewards per difficulty
export const XP_TABLE = {
  easy: 100,
  medium: 250,
  hard: 500,
  boss: 1000,
};

// Penalty XP per difficulty (missed task)
export const PENALTY_TABLE = {
  easy: 30,
  medium: 80,
  hard: 200,
  boss: 400,
};

// Class stat modifiers
export const CLASS_MODIFIERS = {
  shadow_knight: { xpMultiplier: 1.1, penaltyMultiplier: 1.0, label: "Shadow Knight" },
  berserker:     { xpMultiplier: 1.3, penaltyMultiplier: 1.5, label: "Berserker" },
  arcane_mage:   { xpMultiplier: 1.2, penaltyMultiplier: 0.9, label: "Arcane Mage" },
  iron_sentinel: { xpMultiplier: 0.9, penaltyMultiplier: 0.5, label: "Iron Sentinel" },
  phantom_assassin: { xpMultiplier: 1.0, penaltyMultiplier: 1.0, label: "Phantom Assassin" },
};

export const xpForLevel = (level) => level * level * 150;

export const calculateLevelFromXp = (totalXp) => {
  let level = 1;
  let xpUsed = 0;
  while (true) {
    const needed = xpForLevel(level);
    if (xpUsed + needed > totalXp) break;
    xpUsed += needed;
    level++;
  }
  return { level, xpIntoLevel: totalXp - xpUsed };
};

export const getRankFromLevel = (level) => {
  if (level >= 50) return "SSS";
  if (level >= 40) return "SS";
  if (level >= 30) return "S";
  if (level >= 20) return "A";
  if (level >= 15) return "B";
  if (level >= 10) return "C";
  if (level >= 5)  return "D";
  return "E";
};

export const RANK_COLORS = {
  E: "#9ca3af",
  D: "#22c55e",
  C: "#3b82f6",
  B: "#a855f7",
  A: "#f59e0b",
  S: "#ef4444",
  SS: "#ec4899",
  SSS: "#fbbf24",
};

// Streak bonuses: after N streak days, xp multiplier bonus
export const getStreakBonus = (streak) => {
  if (streak >= 30) return 0.5;
  if (streak >= 14) return 0.3;
  if (streak >= 7)  return 0.2;
  if (streak >= 3)  return 0.1;
  return 0;
};

// Achievement keys and conditions
export const ACHIEVEMENTS = [
  { key: "first_quest",      title: "First Quest",         description: "Complete your first task",           xpBonus: 50,   icon: "⚔️",  rarity: "common",    condition: "Complete 1 task" },
  { key: "streak_3",        title: "Awakening",            description: "3-day streak",                       xpBonus: 100,  icon: "🔥",  rarity: "common",    condition: "3 day streak" },
  { key: "streak_7",        title: "Hunter's Resolve",     description: "7-day streak",                       xpBonus: 250,  icon: "💠",  rarity: "rare",      condition: "7 day streak" },
  { key: "streak_30",       title: "Shadow Monarch",       description: "30-day streak",                      xpBonus: 1000, icon: "👑",  rarity: "legendary", condition: "30 day streak" },
  { key: "rank_up_d",       title: "Rank D Achieved",      description: "Reached D Rank",                     xpBonus: 200,  icon: "🟢",  rarity: "common",    condition: "Reach level 5" },
  { key: "rank_up_s",       title: "S-Rank Hunter",        description: "Reached S Rank",                     xpBonus: 2000, icon: "🔴",  rarity: "legendary", condition: "Reach level 30" },
  { key: "boss_slayer",     title: "Boss Slayer",          description: "Complete a Boss-tier task",          xpBonus: 300,  icon: "🐉",  rarity: "rare",      condition: "Complete a boss task" },
  { key: "tasks_10",        title: "Dungeon Clearer",      description: "Complete 10 tasks",                  xpBonus: 150,  icon: "🗡️",  rarity: "common",    condition: "Complete 10 tasks" },
  { key: "tasks_100",       title: "Raid Leader",          description: "Complete 100 tasks",                 xpBonus: 1000, icon: "🏆",  rarity: "epic",      condition: "Complete 100 tasks" },
  { key: "no_miss_week",    title: "Flawless Hunter",      description: "No missed tasks in 7 days",          xpBonus: 500,  icon: "✨",  rarity: "epic",      condition: "7 days no misses" },
];
