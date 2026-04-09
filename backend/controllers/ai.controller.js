import User from "../models/User.js";
import Task from "../models/Task.js";

export const getSystemAssessment = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    const recentTasks = await Task.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(10);
    const completedCount = await Task.countDocuments({ userId: req.userId, completed: true });
    const missedCount = await Task.countDocuments({ userId: req.userId, missed: true });

    const prompt = `You are the System from Solo Leveling — an omniscient, cold, powerful AI that evaluates hunters. Speak in the style of the System: short, dramatic, authoritative sentences. Use "Hunter" to address the user. Never break character.\n\nHunter stats:\n- Username: ${user.username}\n- Class: ${user.hunterClass || "Unawakened"}\n- Level: ${user.level}\n- Rank: ${user.rank}\n- XP: ${user.xp}\n- Streak: ${user.streak} days\n- Completed quests: ${completedCount}\n- Missed quests: ${missedCount}\n- Recent tasks: ${recentTasks.map(t => `"${t.title}" (${t.difficulty}, ${t.completed ? "completed" : t.missed ? "MISSED" : "pending"})`).join(", ")}\n- Punishment active: ${user.punishmentActive}\n\nGenerate a System Assessment: 3-5 sentences evaluating this hunter's performance. Reference specific stats. Be dramatic and slightly ominous. If they have missed quests, warn them. If they're doing well, acknowledge it but remind them the System is always watching. End with a cryptic directive or warning.`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        max_tokens: 300,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    const assessment = data.choices?.[0]?.message?.content || "The System observes. Continue your quests, Hunter.";

    res.json({ assessment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const suggestDifficulty = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: "Task title required" });

    const prompt = `You are a quest difficulty analyzer for a gamified task system inspired by Solo Leveling.\n\nAnalyze this task and return ONLY a JSON object (no other text):\n{\n  "difficulty": "easy" | "medium" | "hard" | "boss",\n  "reasoning": "one short sentence explaining why"\n}\n\nTask title: "${title}"\nDescription: "${description || "none"}"\n\nGuidelines:\n- easy: simple, quick tasks (< 30 min, low effort)\n- medium: moderate effort, requires focus (30 min - 2 hours)  \n- hard: complex, multi-step, requires deep focus (2+ hours)\n- boss: major project, milestone, or life-changing task`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        max_tokens: 150,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || '{"difficulty":"medium","reasoning":"Unable to analyze."}';
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    res.json(parsed);
  } catch (err) {
    res.status(500).json({ difficulty: "medium", reasoning: "Analysis unavailable." });
  }
};
