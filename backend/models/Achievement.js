import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema({
  key: { type: String, unique: true, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  xpBonus: { type: Number, default: 0 },
  icon: { type: String, default: "⚔️" },
  rarity: { type: String, enum: ["common", "rare", "epic", "legendary"], default: "common" },
  condition: { type: String, required: true }, // human-readable condition description
});

const Achievement = mongoose.model("Achievement", achievementSchema);
export default Achievement;
