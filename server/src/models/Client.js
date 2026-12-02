import mongoose from "mongoose";

export default mongoose.model("Client", new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  logo: { type: String, default: "", trim: true },
  sortOrder: { type: Number, default: 0 },
  published: { type: Boolean, default: true },
}, { timestamps: true }));
