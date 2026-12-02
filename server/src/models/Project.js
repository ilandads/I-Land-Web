import mongoose from "mongoose";
export default mongoose.model("Project", new mongoose.Schema({
  name: { type: String, required: true, trim: true }, category: { type: String, required: true, trim: true },
  label: { type: String, default: "NEW WORK" }, mark: { type: String, required: true, maxlength: 1 },
  color: { type: String, default: "#263a94" }, textColor: { type: String, default: "#ffffff" },
  description: { type: String, default: "" }, client: { type: String, default: "" }, year: { type: String, default: "" },
  services: { type: String, default: "" }, images: { type: [String], default: [] },
  videoUrl: { type: String, default: "", trim: true },
  sortOrder: { type: Number },
  status: { type: String, enum: ["Draft", "Published"], default: "Draft" },
}, { timestamps: true }));
