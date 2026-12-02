import mongoose from "mongoose";
export default mongoose.model("Setting", new mongoose.Schema({
  companyName: { type: String, required: true }, tagline: { type: String, required: true },
  email: { type: String, required: true }, phone: { type: String, required: true },
  aboutTitle: { type: String, default: "Creative ideas.\nMeaningful impact." },
  aboutIntro: { type: String, default: "We are a creative advertising team helping brands make a clear, memorable impression." },
  vision: { type: String, default: "To help ambitious brands become impossible to ignore through meaningful, memorable communication." },
  mission: { type: String, default: "To turn ideas into thoughtful advertising solutions that connect businesses with the people they want to reach." },
  facebook: { type: String, default: "https://www.facebook.com/ilandad" }, youtube: { type: String, default: "#home" },
  tiktok: { type: String, default: "#home" }, instagram: { type: String, default: "#home" },
}, { timestamps: true }));
