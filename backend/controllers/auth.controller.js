import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { CLASS_MODIFIERS, getRankFromLevel } from "../utils/xpCalculator.js";

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

export const register = async (req, res) => {
  try {
    const { username, email, password, fullName } = req.body;
    if (!username || !email || !password || !fullName) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      return res.status(400).json({
        message: exists.email === email ? "Email already registered" : "Username already taken",
      });
    }

    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ username, email, password: hashed, fullName });

    const token = signToken(user._id);
    res.status(201).json({
      message: "Hunter registered. Awaiting class selection.",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        hunterClass: user.hunterClass,
        rank: user.rank,
        level: user.level,
        xp: user.xp,
        streak: user.streak,
        achievements: user.achievements,
        punishmentActive: user.punishmentActive,
        punishmentMessage: user.punishmentMessage,
        xpMultiplier: user.xpMultiplier,
        penaltyMultiplier: user.penaltyMultiplier,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken(user._id);
    res.json({
      message: "Welcome back, Hunter.",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        hunterClass: user.hunterClass,
        rank: user.rank,
        level: user.level,
        xp: user.xp,
        totalXpEarned: user.totalXpEarned,
        streak: user.streak,
        longestStreak: user.longestStreak,
        achievements: user.achievements,
        punishmentActive: user.punishmentActive,
        punishmentMessage: user.punishmentMessage,
        xpMultiplier: user.xpMultiplier,
        penaltyMultiplier: user.penaltyMultiplier,
        title: user.title,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const selectClass = async (req, res) => {
  try {
    const { hunterClass } = req.body;
    const mod = CLASS_MODIFIERS[hunterClass];
    if (!mod) return res.status(400).json({ message: "Invalid hunter class" });

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "Hunter not found" });
    if (user.hunterClass) return res.status(400).json({ message: "Class already selected" });

    user.hunterClass = hunterClass;
    user.xpMultiplier = mod.xpMultiplier;
    user.penaltyMultiplier = mod.penaltyMultiplier;
    await user.save();

    res.json({ message: "Class awakened.", hunterClass, xpMultiplier: mod.xpMultiplier });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "Hunter not found" });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
