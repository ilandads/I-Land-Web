import mongoose from "mongoose";
export default mongoose.model("Service", new mongoose.Schema({
  number: { type: String, required: true }, title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  details: { type: String, trim: true, default: "" },
  deliverables: { type: String, trim: true, default: "" },
  image: { type: String, default: "" },
  published: { type: Boolean, default: true },
}, { timestamps: true }));
